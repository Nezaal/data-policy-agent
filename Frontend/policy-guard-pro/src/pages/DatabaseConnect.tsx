import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Database, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const DatabaseConnect = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"idle" | "connecting" | "connected">("idle");
  const [dbType, setDbType] = useState("");

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("connecting");
    setTimeout(() => setStatus("connected"), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
          <button onClick={() => navigate("/dashboard")} className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <Database className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium text-foreground">Database Connection</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="animate-fade-in">
          <h1 className="text-lg font-semibold text-foreground">Connect your database</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            PolicyGuard will read your database to check records against compliance policies.
          </p>

          <form onSubmit={handleConnect} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Database type</Label>
              <Select value={dbType} onValueChange={setDbType}>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Select database" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="postgres">PostgreSQL</SelectItem>
                  <SelectItem value="mysql">MySQL</SelectItem>
                  <SelectItem value="mssql">Microsoft SQL Server</SelectItem>
                  <SelectItem value="oracle">Oracle</SelectItem>
                  <SelectItem value="snowflake">Snowflake</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Host</Label>
                <Input placeholder="db.example.com" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Port</Label>
                <Input placeholder="5432" className="h-10" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Database name</Label>
              <Input placeholder="production_db" className="h-10" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-sm font-medium">Username</Label>
                <Input placeholder="readonly_user" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">Password</Label>
                <Input type="password" placeholder="••••••••" className="h-10" />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="submit"
                disabled={status === "connecting"}
                className="h-10 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {status === "connecting" && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {status === "connected" ? "Connected" : status === "connecting" ? "Connecting…" : "Test & Connect"}
              </Button>
              {status === "connected" && (
                <span className="flex items-center gap-1.5 text-sm text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  Connection successful
                </span>
              )}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default DatabaseConnect;
