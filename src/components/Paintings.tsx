import Image from 'next/image';

export default function Paintings() {
  return (
    <div>
      <h2 className="bg-cyan-800 text-amber-100 text-xl p-4 font-extrabold mb-4 mt-20">
        Things I&apos;ve painted (click/tap on titles)
      </h2>

      <div className="grid grid-cols-2 gap-7">

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/untitled-1.jpg" alt="untitled-1" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">untitled-1</summary>
            <p className="mt-5 text-xs">First one I painted sometime in the latter half of 2025. Went in with a plan for this one. I was feeling real lonely. That's supposed to be an ocean of blood by the way. That's me on the boat! Maybe that blue was my only respite. From all that pain, grief, isolation, rage, despair. Infantile in its expression but woah it was relieving! </p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/untitled-2.jpg" alt="untitled-2" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">untitled-2</summary>
            <p className="mt-5 text-xs">What was going on here? I was in love. I think I was intuitively capturing that sense of being synchronised, however short-lived it was. A kind of dance between two blue souls. I liked messing around with the textures of the blue on this one. Wavy!</p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/untitled-3.jpg" alt="untitled-3" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">untitled-3</summary>
            <p className="mt-5 text-xs">OH! This one! I guess you could say this is something of a progressor to Untitled-1. I was IN it this time. So close to the red and blue. Yeah I felt quite trapped where I was. Utter confusion. I couldn't leave but I couldn't quite understand how to get in. I didn't even know what I really wanted at that point. I was drowning in grief I'd been hiding away for some time. And yeah. I couldn't contain my grief or my respite. I couldn't tell one from the other, hence why they're bleeding. Fucking hideous.</p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/cum-something.jpg" alt="cum-something" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">cum something</summary>
            <p className="mt-5 text-xs">I must have been horny. And angry. Some sweet release of all that grief and rage. Of course I used a phallus to express this release. I felt SO ALIVE.</p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/weird-matchsticks.jpg" alt="weird-matchticks" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">weird matchsticks</summary>
            <p className="mt-5 text-xs">This one's an outlier. I knew what green I wanted to use. I wanted to involve matchsticks. And the rest just happened. I remember that at the time, I was struggling to light my cigarettes using matchsticks. My hands were so shaky in all that profuse exhaustion and stress. The face? I don't know how that even happened. One second I was painting a squiggly black line and then boom! Face. I think this was when I realised how easily I can set fire to things(myself included). </p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/cotton-candy.jpg" alt="cotton-candy" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">cotton candy</summary>
            <p className="mt-5 text-xs">I don't know where I got the idea for this one from. But that's blood, once again. A recurring motif! Compression and consumption. Cotton Candy. I took all that red, mushed it all up and took a nice big chomp chomp. </p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/mulch.jpg" alt="mulch" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">mulch</summary>
            <p className="mt-5 text-xs">AH yes one of my favourites. Not for any reason besides the fact that the painting seemed to stop being a painting but actually became an artifact of frustration. I was trying so hard to keep painting and keep expressing but I was all out. Even the red wasn't as rich anymore. Not so textured. I was dull and ticked off. Yeah that hole is literally from painting on the same spot over and over and over and over. Hole. I could breathe! </p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/mind-crack.jpg" alt="mind-crack" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">mind crack</summary>
            <p className="mt-5 text-xs">I know exactly what this one was. It was a long time after mulch. I remember marking my birthday as a kind of internal turning point. I was feeling very much alive. Still not done facing my demons but there was something of a great big breakthrough I had. Obviously, breakthroughs don't just happen overnight. At least not this one. I guess something snapped though. Many things snapped. And I grabbed that dang sketchbook and painted red and then the rest just happened. Once again! Yeah this one was SO fun. </p>
          </details>
        </article>

        <article className="bg-amber-200 hover:bg-amber-400 transition-colors p-4">
          <div className="relative h-72 w-full">
            <Image src="/paintings/filth.jpg" alt="filth" fill className="object-contain" />
          </div>
          <details className="mt-3 text-center text-fuchsia-900">
            <summary className="text-xl cursor-pointer hover:underline list-none">filth</summary>
            <p className="mt-5 text-xs">Dirty. Dirty. Dirty. Mud. Cum. Blood. Shit. Dirty. Nasty. Hatred. Anger. Disappointment. Betrayal. Frustration. Dismay. Contempt. Agony. Disgust. 
              Yeah this one was really fun too I won't lie. It doesn't really have any form at all. There's no structure here. It's a damn mosaic of textures and colours. I messed around with letting these colours bleed into one another. Yeah it really felt like a culmination of some of the dark and filthy stuff I'd been unable to express. It came after I started writing my little public diary entries on my Substack. Weirdly enough, writing seemed to open up that side of things for me. And then... this happened. 
            </p>
          </details>
        </article>
      </div>
    </div>
  );
}
