import Image from "next/image";
import { Navigation } from "../ui/navigation";
import { Dialog, DialogTrigger, DialogContent } from "../ui/dialog";

export function Header() {
  return (
    <header className="flex flex-row">
      <Image
        src={"/logo-final.png"}
        alt={"logo"}
        width={260}
        height={82}
        className="object-contain"
      />
      <Navigation />
      <Dialog>
        <DialogTrigger className="h-12 px-6 flex items-center bg-white hover:bg-white/80 text-black rounded-full transition-colors duration-300 text-md">
          Book a time
        </DialogTrigger>
        <DialogContent>
          <h2 className="text-2xl font-bold mb-2">Book a Consultation</h2>
          <p className="text-black/60">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
          <p className="text-black/60">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
            fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt.
          </p>
        </DialogContent>
      </Dialog>
    </header>
  );
}
