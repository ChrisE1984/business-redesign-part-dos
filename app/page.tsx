import Image from "next/image";

const Page = () => {
  return (
    <main>
      <div>

        <div className="flex justify-between">
          <div>
            <p>SHOP BY GAME</p>
            <h2>What are you playing?</h2>
          </div>
          <div>
            <p>Four shelves, one counter. Pick a game to jump to its newest arrivals.</p>
          </div>
        </div>

        <section className="flex gap-5">

          <div className="rounded-xl bg-green-100 border border-green-200">
            <Image className="" src="./images/Magic-The-Gathering-logo.png"></Image>
            <div className="flex justify-between p-3">
              <p className="font-bold">Magic</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

          <div className="rounded-xl bg-yellow-100 border border-yellow-200">
            <Image className="" src="./images/pokemon-logo.png"></Image>
            <div className="flex justify-between p-3">
              <p className="font-bold">Pokémon</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

          <div className="rounded-xl bg-red-100 border border-red-200">
            <Image className="" src="./images/Dungeons-and-Dragons-logo.png"></Image>
            <div className="flex justify-between p-3">
              <p className="font-bold">D&D</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

          <div className="rounded-xl bg-blue-100 border border-blue-200">
            <Image className="" src="./images/UtopiaGames.png"></Image>
            <div className="flex justify-between p-3">
              <p className="font-bold">Retro</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

        </section>
      </div>

      <div>

        <div className="border-b flex">
          <Image className="h-[60px] " src="./images/Magic-The-Gathering-logo.png"></Image>
          <div className="">
            <p>LATEST PRODUCTS . 4</p>
            <h2>Magic: The Gathering</h2>
          </div>
        </div>

        <section className="flex gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/cloud.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Cloud</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck from the Final Fantasy set, led by Cloud.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/terra.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Terra</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck led by Terra Branford.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/Yshtola.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Y'shtola</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck led by Y'shtola Rhul.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/Yshtola.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Tidus</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck led by Tidus, Blitzball star.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

        <div className="border-b flex">
          <Image className="h-[60px] " src="./images/pokemon-logo.png"></Image>
          <div className="">
            <p>LATEST PRODUCTS . 4</p>
            <h2>Pokémon TCG</h2>
          </div>
        </div>

        <section className="flex gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/30thBox.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Elite Trainer Box</p>
            <p className="text-[#57534E]">Nine booster packs, sleeves, dice and a storage box for Pokémon's 30th.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$100.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/30thDitto.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Ditto Box</p>
            <p className="text-[#57534E]">Collector box with Ditto promo, booster packs and an oversize card.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$85.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/30thBundle6.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Booster Bundle</p>
            <p className="text-[#57534E]">Six 30th Anniversary booster packs in one bundle.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$60.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/30thBooster.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Booster</p>
            <p className="text-[#57534E]">A single 30th Anniversary booster pack. Pull something shiny.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$10.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

        <div className="border-b flex">
          <Image className="h-[60px] " src="./images/Dungeons-and-Dragons-logo.png"></Image>
          <div className="">
            <p>LATEST PRODUCTS . 4</p>
            <h2>Dungeons & Dragons</h2>
          </div>
        </div>

        <section className="flex gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/PlayerHandbook.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Player's Handbook</p>
            <p className="text-[#57534E]">The core rulebook for creating characters and playing D&D.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/DungeonMasterGuide.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Dungeon Master's Guide</p>
            <p className="text-[#57534E]">Everything a DM needs to build worlds and run the table.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/MonsterManual.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Monster Manual</p>
            <p className="text-[#57534E]">Hundreds of creatures to throw at your party, with full stat blocks.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/WorldWarcraft.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">D&D: World of Warcraft</p>
            <p className="text-[#57534E]">Adventure in Azeroth with 5th-edition rules and classes.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

        <div className="border-b flex">
          <Image className="h-[60px] " src="./images/UtopiaGames.png"></Image>
          <div className="">
            <p>LATEST PRODUCTS . 4</p>
            <h2>Retro Games</h2>
          </div>
        </div>

        <section className="flex gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/DoubleDragon2.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Double Dragon II – NES</p>
            <p className="text-[#57534E]">Original NES cartridge, cleaned and tested.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$15.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/SonicBlast.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Sonic Blast – Game Gear</p>
            <p className="text-[#57534E]">Sega Game Gear cartridge. Tested and ready to play.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$32.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/ZeldaN64.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Zelda: Majora's Mask – N64 Gold Cart</p>
            <p className="text-[#57534E]">Collector's gold cartridge for Nintendo 64, tested and ready to play.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$100.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <Image className="w-auto h-[200px] mx-auto" src="./images/MarioKartDS.png"></Image>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Mario Kart - DS</p>
            <p className="text-[#57534E]">Nintendo DS cartridge with case. Race online or local.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$32.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

      </div>


      <div className="bg-[#1C1917] p-20">
        <div className="flex justify-between">
          <div>
            <p className="text-red-700">EVERY WEEK</p>
            <h2 className="text-white">Play with us</h2>
          </div>
          <div className="border rounded-xl p-2">
            <button className="text-white ">Full schedule -&gt;</button>
          </div>
        </div>

        <section className="flex gap-5">

          <article className="border rounded-xl border-[#57534E] p-5">
            <Image src="./images/CedhTourn.png"></Image>
            <div className="bg-zinc-800">
              <div className="flex gap-3">
                <p className="text-red-700">MONDAY</p>
                <p className="text-[#57534E]">3 - 7 PM</p>
              </div>
              <p className="text-white font-semibold">cEDH Tournament</p>
              <p className="text-[#57534E]">Competitive Commander. Full proxy allowed.</p>
              <div className="flex justify-between">
                <p className="text-[#57534E]">ENTRY</p>
                <p className="text-red-700 font-semibold">$10.00</p>
              </div>
            </div>
          </article>

          <article className="border rounded-xl border-[#57534E] p-5">
            <Image src="./images/PokeChamp.png"></Image>
            <div className="bg-zinc-800">
              <div className="flex gap-3">
                <p className="text-red-700">SUNDAY</p>
                <p className="text-[#57534E]">12 - 3 PM</p>
              </div>
              <p className="text-white font-semibold">Pokémon TCG Championships</p>
              <p className="text-[#57534E]">Bring a 60-card deck. Prizes for top 4.</p>
              <div className="flex justify-between">
                <p className="text-[#57534E]">ENTRY</p>
                <p className="text-red-700 font-semibold">$15.00</p>
              </div>
            </div>
          </article>

          <article className="border rounded-xl border-[#57534E] p-5">
            <Image src="./images/PokeChampAd.png"></Image>
            <div className="bg-zinc-800">
              <div className="flex gap-3">
                <p className="text-red-700">SUNDAY</p>
                <p className="text-[#57534E]">3 PM</p>
              </div>
              <p className="text-white font-semibold">Pokémon VGC Champions</p>
              <p className="text-[#57534E]">Video Game Champions. Switch, Switch 2 or mobile.</p>
              <div className="flex justify-between">
                <p className="text-[#57534E]">ENTRY</p>
                <p className="text-red-700 font-semibold">$15.00</p>
              </div>
            </div>
          </article>

        </section>

      </div>


    </main>
  );
}

export default Page