import { useState } from "react";
import { useCreateMessageMutation } from "../service/messageApi";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function AddMessageSidebar() {
  const [message, setMessage] = useState("");
  const [createMessage, { isLoading }] = useCreateMessageMutation();
  const MAX_LENGTH = 100;
  const isInvalid = message.trim().length === 0 || message.length >= MAX_LENGTH;

  const handleSend = async () => {

    if (isInvalid) {
      return;
    }

    try {
      await createMessage({ message }).unwrap();
      setMessage("");
    } catch (err) {
      console.error("Błąd wysyłania:", err);
    }
  };

  return (
    <div className="w-full md:w-80 rounded-xl border bg-card p-6 text-card-foreground shadow-xl">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        Dodaj wiadomość
      </h2>

      <div className="space-y-4">
        <div className="flex flex-col gap-2" data-invalid={isInvalid ? "" : undefined}>
          <Label htmlFor="message-input" className={"text-white"}>
            Twoja wiadomość
          </Label>

          <Textarea
            id="message-input"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
            }}
            className={`border bg-background transition-all min-h-[120px] ${isInvalid ? "border-border ring-1 ring-border" : "border-input"
              }`}
            placeholder="Napisz wiadomość..."
          />
          <div className="flex justify-end px-1">
            <span className={`text-[10px] uppercase tracking-wider ${isInvalid
              ? "text-red-500 font-bold"
              : "text-muted-foreground"
              }`}>
              {message.length} / {MAX_LENGTH}
            </span>
          </div>

          {isInvalid && (
            <p className="text-sm text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
              {message.length === 0 ? "Wiadomość jest za krótka!" : "Wiadomość jest za długa!"}
            </p>
          )}

          <Button
            onClick={handleSend}
            disabled={isLoading || isInvalid}
            className="w-full rounded-full gap-2 mt-2 bg-primary hover:opacity-90 transition-all"
          >
            {isLoading ? (
              <span className="animate-spin">🌀</span>
            ) : (
              <>
                Wyślij
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16" height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}