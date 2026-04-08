'use client';

import { useState } from "react";
import { useUpdateMessageMutation } from "../service/messageApi"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import type { EditMessageProps } from '../types/types';

export function EditMessagePopover({ id, currentMessage }: EditMessageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [newMessage, setNewMessage] = useState(currentMessage);
  const [updateMessage, { isLoading }] = useUpdateMessageMutation();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateMessage({ id, message: newMessage }).unwrap();
      setIsOpen(false); 
    } catch (err) {
      console.error("Błąd edycji:", err);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger>
        <Button variant="outline" size="sm" className="rounded-full border-border hover:bg-accent/20">
          Edytuj 🔧
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 border-border bg-card shadow-2xl">
        <form onSubmit={handleUpdate} className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Edytuj wiadomość</h4>
            <p className="text-sm text-muted-foreground">
              Zmieniasz treść wiadomości #{id}
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor={`edit-${id}`}>Treść</Label>
              <Input
                id={`edit-${id}`}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="col-span-3 h-8 border-border bg-background"
              />
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <Button 
                type="button" 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsOpen(false)}
              >
                Anuluj
              </Button>
              <Button 
                type="submit" 
                className=" rounded-full bg-primary hover:opacity-90 transition-all"
                size="sm" 
                disabled={isLoading || newMessage === currentMessage}
              >
                {isLoading ? "..." : "Zapisz "}
              </Button>
            </div>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}