import Image from "next/image";
import heroImg from "../../../public/apoiase-banner.jpg";

export default function Page() {
  return (
    <section className="w-full min-h-[80dvh] flex flex-col items-center justify-center pt-8">
      <div className="w-full max-w-5xl flex flex-col items-center gap-4">
        <div>
          <span className="flex leading-tight bg-linear-to-r from-brand-green/20 text-neutral-300 font-semibold text-xs px-2 py-0.5 rounded border outline outline-[#00ff846c] border-[#00000027]">Em Conceito</span>
        </div>
        <h1 className="text-5xl leading-snug text-center font-black">Construa experiências imersivas e campanhas memoráveis</h1>
        <p className="text-neutral-400 text-center">Vamos redefinir a forma como você cria, compartilha e vive suas aventuras. <br /> Inscreva-se e fique ligado.</p>
      </div>
      <div className="mt-12">
        <Image src={heroImg} alt="Hero Image" width={1204} height={726} className="max-w-[820] border border-border rounded-md" />
        <span className="w-full flex justify-center text-xs italic mt-3 text-neutral-600">A imagem tem o objetivo de transmitir a essência do produto mas não garante seu aspecto ou funcionalidades finais.</span>
      </div>
    </section>
  );
}
