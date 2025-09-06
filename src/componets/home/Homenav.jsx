import Video from "./Video";

const Homenav = () => {
  return (
    <div className="  max-md:py-52 max-sm:py-30 max-lg:py-20 font-[font1] h-screen  pt-10 text-center">
        <div className="text-[8vw]  uppercase leading-[8.7vw]">L'étincelle</div>
        <div className="text-[8vw] justify-center flex items-center uppercase leading-[9vw]">qui
            <div className=" h-[8vw] w-[16vw] rounded-2xl overflow-hidden">
               <Video/>
            </div>
            génère</div>
        <div className="text-[9vw]  uppercase leading-[9vw]">
          la créativité
        </div>
        <div  className="flex justify-end text-right  ">
          <p className="max-sm:text-[1.6vw] max-sm:py-14 max-sm:w-[36vw]   text-[1vw] w-[26vw] flex mr-[1.8vw]  text-end md:py-10">
K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
        </div>
    </div>
  );
};

export default Homenav;
