import { useState } from "react";
import { useCreateMessageMutation } from "../service/messageApi"; 
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label"; 

export default function AddMessageSidebar() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  
  const [createMessage, { isLoading }] = useCreateMessageMutation();

  const handleSend = async () => {

    if (message.trim().length < 3) {
      setError(true);
      return;
    }

    try {
      setError(false);
      await createMessage({ message }).unwrap();
      setMessage("");
    } catch (err) {
      console.error("Błąd wysyłania:", err);
    }
  };

  return (
    <div className="w-full md:w-80 rounded-xl border bg-card p-6 text-card-foreground shadow-xl">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        Dodaj wiadomość 🚀
      </h2>
      
      <div className="space-y-4">
        <div className="flex flex-col gap-2" data-invalid={error ? "" : undefined}>
          <Label htmlFor="message-input" className={error ? "text-border" : ""}>
            Twoja wiadomość
          </Label>
          
          <Textarea 
            id="message-input"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError(false); 
            }}
            className={`border bg-background transition-all min-h-[120px] ${
              error ? "border-border ring-1 ring-border" : "border-input"
            }`}
            placeholder="Napisz wiadomość..."
          />
          
          {error && (
            <p className="text-sm text-border font-medium animate-in fade-in slide-in-from-top-1">
              Wiadomość jest za krótka!
            </p>
          )}

          <Button 
            onClick={handleSend}
            disabled={isLoading}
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