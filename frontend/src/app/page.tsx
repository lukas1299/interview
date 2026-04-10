'use client';

import { useGetAllMessagesQuery, useDeleteMessageMutation } from "../service/messageApi";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table"


import { Button } from "../components/ui/button"
import AddMessageSidebar from "../components/messages/AddMessageSidebar";
import { EditMessagePopover } from "../components/messages/EditMessagePopover";

export default function Home() {
  const { data: messages, isLoading } = useGetAllMessagesQuery();

  const [deleteMessage, { isLoading: isDeleting }] = useDeleteMessageMutation();

  const handleDelete = async (id: string) => {
    if (confirm("Czy na pewno chcesz usunąć tę wiadomość?")) {
      try {
        await deleteMessage(id).unwrap();
      } catch (err) {
        console.error("Błąd podczas usuwania:", err);
      }
    }

  };

  return (
    <div className="min-h-screen bg-background p-8">
      <main className="max-w-5xl mx-auto flex flex-col gap-6">

        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold tracking-tight">Panel Wiadomości</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 rounded-xl border bg-card text-card-foreground shadow-xl overflow-hidden">
            <Table>
              <TableCaption className="pb-4">Lista wszystkich wiadomości z bazy danych.</TableCaption>
              <TableHeader className="bg-muted/30">
                <TableRow className="border-border">
                  <TableHead className="w-[100px] font-bold">ID</TableHead>
                  <TableHead className="font-bold">Wiadomość</TableHead>
                  <TableHead className="text-right font-bold">Akcje</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {messages?.map((msg) => (
                  <TableRow key={msg.id} className="hover:bg-accent/20 border-border transition-colors">
                    <TableCell className="font-mono text-muted-foreground">{msg.id}</TableCell>
                    <TableCell className="font-medium">{msg.message}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <EditMessagePopover id={msg.id} currentMessage={msg.message} />
                        <Button variant="destructive" size="sm" onClick={() => handleDelete(msg.id)}>{isDeleting ? "..." : "Usuń ❌"}</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <AddMessageSidebar />

        </div>

        {isLoading && <p className="text-center text-muted-foreground animate-pulse text-lg">Pobieranie danych...</p>}
      </main>
    </div>
  );
}