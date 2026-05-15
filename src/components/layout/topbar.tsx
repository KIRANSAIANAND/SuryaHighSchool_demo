import { Bell, Search, UserCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center flex-1 max-w-md relative">
        <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search students, notices..." 
          className="pl-9 bg-background/50 border-border/50 focus-visible:ring-primary/20"
        />
      </div>
      
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
        </Button>
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium leading-none">Demo User</p>
            <p className="text-xs text-muted-foreground mt-1">demo@suryahigh.edu.in</p>
          </div>
          <UserCircle className="w-8 h-8 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}
