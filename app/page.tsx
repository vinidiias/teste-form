import Image from "next/image";
import { Cards } from "./components/cards";
import { Form } from "./components/form";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background">
      <main className="flex min-h-screen w-full relative">
        {/* FUNDO DIRETO */}
        <div className="w-[30%] min-w-[280px] relative">
          <div className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2">
            <Cards />
          </div>
          <Image
            src="/images/bg-main-desktop.png"
            width={0}
            height={0}
            className="w-full h-full"
            alt="bg-main"
          />
        </div>
        {/* FORM */}
        <div className="m-auto max-w-md w-full">
          <Form />
        </div>
      </main>
    </div>
  );
}
