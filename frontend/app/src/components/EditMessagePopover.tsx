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

  const MAX_LENGTH = 100;
  const isInvalid = newMessage.trim().length === 0 || newMessage.length >= MAX_LENGTH;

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
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor={`edit-${id}`} className="mt-2">
                Treść
              </Label>
              <div className="col-span-3 flex flex-col gap-1">
                <Input
                  id={`edit-${id}`}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  maxLength={MAX_LENGTH}
                  className="h-8 border-border bg-background"
                />
                <div className="flex justify-end px-1">
                  <span className={`text-[10px] uppercase tracking-wider ${newMessage.length >= MAX_LENGTH || newMessage.length === 0
                      ? "text-red-500 font-bold"
                      : "text-muted-foreground"
                    }`}>
                    {newMessage.length} / {MAX_LENGTH}
                  </span>
                </div>
              </div>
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
                disabled={isLoading || newMessage === currentMessage || isInvalid}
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