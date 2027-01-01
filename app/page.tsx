import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#F6F3EE]">

      <header className="bg-[#1C1917] flex justify-between">
        <img src="./images/utopia-logo.png"></img>
        <a className="text-[#E7E2DA]">Magic</a>
        <a className="text-[#E7E2DA]">Pokémon</a>
        <a className="text-[#E7E2DA]">D&D</a>
        <a className="text-[#E7E2DA]">Retro Games</a>
        <a className="text-[#E7E2DA]">Events</a>
        <div className="border rounded-xl border-[#57534E] flex">
          <p className="text-[#22C55E]">·</p>
          <p className="text-[#E7E2DA]">(209) 526-7184</p>
        </div>
      </header>

      <div>
        <img src="./images/utopia-games-upscaled-smooth-4x.png"></img>
        <div className="rounded-xl bg-gray-500 flex">
          <p className="text-[#22C55E]">·</p>
          <p className="text-white">Open today · 11 AM – 7 PM</p>
        </div>
        <p className="text-red-700">Modesto, CA · Tully Rd</p>
        <h1 className="text-white">UTOPIA GAMES</h1>
        <p className="text-white">AND COLLECTIBLES</p>
        <p className="text-[#E7E2DA]">Magic, Pokémon, D&D and retro games. Shop the shelves, then stay and play. Tournaments every week.</p>
        <button className="text-white bg-red-700 rounded-md py-4 px-6">Shop new arrivals</button>
        <button className="text-white border border-white rounded-md py-4 px-6">See this week's events</button>
      </div>

      <div className="px-30">

        <div className="flex justify-between">
          <div>
            <p className="text-red-700">SHOP BY GAME</p>
            <h2>What are you playing?</h2>
          </div>
          <div>
            <p>Four shelves, one counter. Pick a game to jump to its newest arrivals.</p>
          </div>
        </div>

        <section className="grid grid-cols-4 gap-5 justify-between">

          <div className="rounded-xl bg-green-100 border border-green-200">
            <img className="h-[100] m-auto" src="./images/Magic-The-Gathering-logo.png"></img>
            <div className="flex justify-between p-3">
              <p className="font-bold">Magic</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

          <div className="rounded-xl bg-yellow-100 border border-yellow-200">
            <img className="w-[180] m-auto" src="./images/pokemon-logo.png"></img>
            <div className="flex justify-between p-3">
              <p className="font-bold">Pokémon</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

          <div className="rounded-xl bg-red-100 border border-red-200">
            <img className="h-[100] m-auto" src="./images/Dungeons-and-Dragons-logo.png"></img>
            <div className="flex justify-between p-3">
              <p className="font-bold">D&D</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

          <div className="rounded-xl bg-blue-100 border border-blue-200">
            <img className="h-[100] m-auto" src="./images/UtopiaGames.png"></img>
            <div className="flex justify-between p-3">
              <p className="font-bold">Retro</p>
              <p className="text-[#57534E]">4 ITEMS</p>
            </div>
          </div>

        </section>
      </div>

      <div className="p-30">

        <div className="border-b flex mb-6">
          <img className="h-[60px] " src="./images/Magic-The-Gathering-logo.png"></img>
          <div className="">
            <p className="text-[#57534E]">LATEST PRODUCTS • 4</p>
            <h2>Magic: The Gathering</h2>
          </div>
        </div>

        <section className="grid grid-cols-4 gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/cloud.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Cloud</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck from the Final Fantasy set, led by Cloud.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/terra.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Terra</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck led by Terra Branford.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/Yshtola.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Y'shtola</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck led by Y'shtola Rhul.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#17703D] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/Yshtola.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Final Fantasy Commander – Tidus</p>
            <p className="text-[#57534E]">Ready-to-play 100-card Commander deck led by Tidus, Blitzball star.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

        <div className="border-b flex mb-6">
          <img className="h-[60px] " src="./images/pokemon-logo.png"></img>
          <div className="">
            <p className="text-[#57534E]">LATEST PRODUCTS • 4</p>
            <h2>Pokémon TCG</h2>
          </div>
        </div>

        <section className="grid grid-cols-4 gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/30thBox.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Elite Trainer Box</p>
            <p className="text-[#57534E]">Nine booster packs, sleeves, dice and a storage box for Pokémon's 30th.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$100.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/30thDitto.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Ditto Box</p>
            <p className="text-[#57534E]">Collector box with Ditto promo, booster packs and an oversize card.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$85.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/30thBundle6.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Booster Bundle</p>
            <p className="text-[#57534E]">Six 30th Anniversary booster packs in one bundle.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$60.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#FFCB05] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/30thBooster.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">30th Anniversary Booster</p>
            <p className="text-[#57534E]">A single 30th Anniversary booster pack. Pull something shiny.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$10.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

        <div className="border-b flex mb-6">
          <img className="h-[60px] " src="./images/Dungeons-and-Dragons-logo.png"></img>
          <div className="">
            <p className="text-[#57534E]">LATEST PRODUCTS • 4</p>
            <h2>Dungeons & Dragons</h2>
          </div>
        </div>

        <section className="grid grid-cols-4 gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/PlayerHandbook.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Player's Handbook</p>
            <p className="text-[#57534E]">The core rulebook for creating characters and playing D&D.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/DungeonMasterGuide.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Dungeon Master's Guide</p>
            <p className="text-[#57534E]">Everything a DM needs to build worlds and run the table.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/MonsterManual.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Monster Manual</p>
            <p className="text-[#57534E]">Hundreds of creatures to throw at your party, with full stat blocks.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#7A5230] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/WorldWarcraft.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">D&D: World of Warcraft</p>
            <p className="text-[#57534E]">Adventure in Azeroth with 5th-edition rules and classes.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$50.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

        </section>

        <div className="border-b flex mb-6">
          <img className="h-[60px] " src="./images/UtopiaGames.png"></img>
          <div className="">
            <p className="text-[#57534E]">LATEST PRODUCTS • 4</p>
            <h2>Retro Games</h2>
          </div>
        </div>

        <section className="grid grid-cols-4 gap-5">

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/DoubleDragon2.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Double Dragon II – NES</p>
            <p className="text-[#57534E]">Original NES cartridge, cleaned and tested.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$15.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/SonicBlast.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Sonic Blast – Game Gear</p>
            <p className="text-[#57534E]">Sega Game Gear cartridge. Tested and ready to play.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$32.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/ZeldaN64.png"></img>
            <p className="font-bold w-61 text-base mt-12 xl:mt-0">Zelda: Majora's Mask – N64 Gold Cart</p>
            <p className="text-[#57534E]">Collector's gold cartridge for Nintendo 64, tested and ready to play.</p>
            <div className="flex justify-between">
              <p className="mt-auto text-red-700 font-semibold">$100.00</p>
              <p className="text-[#57534E] font-semibold">View</p>
            </div>
          </article>

          <article className="p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-[#1D63D8] to-white flex h-[377px] flex-col">
            <img className="w-auto h-[200px] mx-auto" src="./images/MarioKartDS.png"></img>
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

        <section className="grid grid-cols-3 gap-5">

          <article className="bg-[#26221F] border rounded-xl border-[#57534E] p-5">
            <img src="./images/CedhTourn.png"></img>
            <div className="">
              <div className="flex gap-3">
                <p className="text-red-700">MONDAY</p>
                <p className="text-[#A8A29E]">3 - 7 PM</p>
              </div>
              <p className="text-white font-semibold">cEDH Tournament</p>
              <p className="text-[#A8A29E]">Competitive Commander. Full proxy allowed.</p>
              <div className="flex justify-between">
                <p className="text-[#A8A29E]">ENTRY</p>
                <p className="text-red-700 font-semibold">$10.00</p>
              </div>
            </div>
          </article>

          <article className="bg-[#26221F] border rounded-xl border-[#57534E] p-5">
            <img src="./images/PokeChamp.png"></img>
            <div className="">
              <div className="flex gap-3">
                <p className="text-red-700">SUNDAY</p>
                <p className="text-[#A8A29E]">12 - 3 PM</p>
              </div>
              <p className="text-white font-semibold">Pokémon TCG Championships</p>
              <p className="text-[#A8A29E]">Bring a 60-card deck. Prizes for top 4.</p>
              <div className="flex justify-between">
                <p className="text-[#A8A29E]">ENTRY</p>
                <p className="text-red-700 font-semibold">$15.00</p>
              </div>
            </div>
          </article>

          <article className="bg-[#26221F] border rounded-xl border-[#57534E] p-5">
            <img src="./images/PokeChampAd.png"></img>
            <div className="">
              <div className="flex gap-3">
                <p className="text-red-700">SUNDAY</p>
                <p className="text-[#A8A29E]">3 PM</p>
              </div>
              <p className="text-white font-semibold">Pokémon VGC Champions</p>
              <p className="text-[#A8A29E]">Video Game Champions. Switch, Switch 2 or mobile.</p>
              <div className="flex justify-between">
                <p className="text-[#A8A29E]">ENTRY</p>
                <p className="text-red-700 font-semibold">$15.00</p>
              </div>
            </div>
          </article>

        </section>

      </div>

      <div>

        <section className="p-20 grid grid-cols-2">
          <img className="rounded-xl" src="./images/sellGames.png"></img>
          <div className="p-16">
            <p className="text-[#C8102E]">BUY • SELL • TRADE</p>
            <h2>Sell your games</h2>
            <p className="text-[#57534E]">Bring in cards, consoles and retro games. We buy, trade and give store credit, and we'll tell you what it's worth on the spot.</p>
            <div className="flex gap-2">
              <p className="bg-white border rounded-xl p-1">CARDS</p>
              <p className="bg-white border rounded-xl p-1">CONSOLES</p>
              <p className="bg-white border rounded-xl p-1">CARTRIDGES</p>
              <p className="bg-white border rounded-xl p-1">SEALED PRODUCT</p>
            </div>
            <button className="py-2 px-3 bg-[#C8102E] text-white rounded-md font-semibold">Call (209) 526-7184</button>
          </div>
        </section>

      </div>


      <footer className="bg-[#1C1917] px-30 py-20">

        <div className="grid grid-cols-4">

          <div>
            <img src="./images/utopia-logo.png"></img>
            <p className="text-[#A8A29E]">Cards, tabletop and retro games on Tully Road. Play here every week.</p>
          </div>

          <div>
            <p className="text-red-700">CONTACT US</p>
            <p className="text-white">(209) 526-7184</p>
            <p className="text-[#E7E2DA]">2051 Tully Rd Modesto, CA 95350</p>
            <div>
              <a href="" className="border rounded-xl p-2 text-[#F6F3EE] border-[#57534E]">Facebook</a>
              <a href="" className="border rounded-xl p-2 text-[#F6F3EE] border-[#57534E]">@utopia_games</a>
            </div>
          </div>

          <div>
            <p className="text-red-700">STORE HOURS</p>
          </div>

          <div className="flex flex-col">
            <p className="text-red-700">SHOP</p>
            <a href="" className="text-white">Magic: The Gathering</a>
            <a href="" className="text-white">Pokémon TCG</a>
            <a href="" className="text-white">Dungeons & Dragons</a>
            <a href="" className="text-white">Retro Games</a>
            <a href="" className="text-white">Events</a>
          </div>
        </div>

        <div className="mt-6 border-t border-[#A8A29E]">
          <div className="text-[#A8A29E] mt-6 flex justify-between">
            <p className="">© 2026 Utopia Games and Collectibles · Modesto, CA</p>
            <p className="">BUY · SELL · TRADE</p>
          </div>
        </div>

      </footer>

    </main>
  );
}
