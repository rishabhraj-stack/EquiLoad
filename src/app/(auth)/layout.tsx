import Image from "next/image";
import { BookMarked } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          {children}
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <div className="flex h-full w-full flex-col items-center justify-center bg-primary p-10 text-primary-foreground">
            <div className="flex items-center gap-4 text-3xl font-bold">
                <BookMarked className="h-10 w-10"/>
                <h1>EquiLoad</h1>
            </div>
            <p className="mt-4 text-center text-lg text-primary-foreground/80">
                The smart way to manage faculty workload and ensure fairness.
            </p>
        </div>
      </div>
    </div>
  );
}
