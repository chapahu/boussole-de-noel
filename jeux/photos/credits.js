// Photos de Wikimedia Commons : [auteur, licence, page, texte de la licence, titre]. Seule leur taille a été réduite.
const CREDITS = {
 "sapin": [
  "Jernej Furman from Maribor, Slovenia",
  "CC BY 2.0",
  "https://commons.wikimedia.org/wiki/File:Christmas_tree_decorated_with_baubles,_boho_ornaments_and_golden_lights._Merry_Christmas!_(51783650592).jpg",
  "https://creativecommons.org/licenses/by/2.0",
  "Christmas tree decorated with baubles, boho ornaments and golden lights. Merry Christmas! (51783650592).jpg"
 ],
 "epicea": [
  "Kestacuy",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:My_christmas_tree_2015.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "My christmas tree 2015.jpg"
 ],
 "tele": [
  "HumanisticRationale (talk)",
  "CC BY 3.0",
  "https://commons.wikimedia.org/wiki/File:RCA_CT-100_screenshot.jpg",
  "https://creativecommons.org/licenses/by/3.0",
  "RCA CT-100 screenshot.jpg"
 ],
 "timbre": [
  "Wikimedia Commons",
  "CC BY-SA 2.0 fr",
  "https://commons.wikimedia.org/wiki/File:Timbres_francais.jpg",
  "https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en",
  "Timbres francais.jpg"
 ],
 "rolex": [
  "Si Griffiths",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Rolex_Submariner_300m_Chonometer.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Rolex Submariner 300m Chonometer.jpg"
 ],
 "dynatac": [
  "Avicente05",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Motorola_DynaTAC_8000X.png",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Motorola DynaTAC 8000X.png"
 ],
 "banane": [
  "Jane023",
  "CC0",
  "https://commons.wikimedia.org/wiki/File:Banana_duct_taped_to_fridge_as_a_reminder_to_eat_less_meat.jpg",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "Banana duct taped to fridge as a reminder to eat less meat.jpg"
 ],
 "neymar": [
  "Antoine Dellenbach",
  "CC BY-SA 2.0",
  "https://commons.wikimedia.org/wiki/File:Neymar_PSG.jpg",
  "https://creativecommons.org/licenses/by-sa/2.0",
  "Neymar PSG.jpg"
 ],
 "souliers": [
  "dbking",
  "CC BY 2.0",
  "https://commons.wikimedia.org/wiki/File:Dorothy%27s_Ruby_Slippers,_Wizard_of_Oz_1938.jpg",
  "https://creativecommons.org/licenses/by/2.0",
  "Dorothy's Ruby Slippers, Wizard of Oz 1938.jpg"
 ],
 "robe": [
  "Cecil Stoughton, White House Photographs",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:Marilyn_Monroe_Happy_Birthday_Mr_President_1962_(wide_crop).jpg",
  "",
  "Marilyn Monroe Happy Birthday Mr President 1962 (wide crop).jpg"
 ],
 "vinci": [
  "Leonardeschi / Attributed to Leonardo da Vinci",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_or_Boltraffio_(attrib)_Salvator_Mundi_circa_1500.jpg",
  "",
  "Leonardo da Vinci or Boltraffio (attrib) Salvator Mundi circa 1500.jpg"
 ],
 "titanic": [
  "Francis Godolphin Osbourne Stuart",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg",
  "",
  "RMS Titanic 3.jpg"
 ],
 "alaska": [
  "Paxson Woelber",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Monahan_Flat_and_the_eastern_Alaska_Range_mountains.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Monahan Flat and the eastern Alaska Range mountains.jpg"
 ],
 "metro": [
  "Chabe01",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Rame_Station_T%C3%A9l%C3%A9graphe_M%C3%A9tro_Paris_Ligne_11_-_Paris_XX_(FR75)_-_2022-06-24_-_1.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Rame Station Télégraphe Métro Paris Ligne 11 - Paris XX (FR75) - 2022-06-24 - 1.jpg"
 ],
 "birkin": [
  "Yvette Religioso-Ilagan from Philippines",
  "CC BY 2.0",
  "https://commons.wikimedia.org/wiki/File:Pink_Birkin_bag.jpg",
  "https://creativecommons.org/licenses/by/2.0",
  "Pink Birkin bag.jpg"
 ],
 "toilettes": [
  "MossAlbatross",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:America_(Cattelan)_side_view.jpg",
  "",
  "America (Cattelan) side view.jpg"
 ],
 "stego": [
  "DraconicDark",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Apex_(dinosaur)_side_view.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Apex (dinosaur) side view.jpg"
 ],
 "burger": [
  "Horacio Cambeiro",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Argentine_burger_made_with_Paty_Cl%C3%A1sica_patty,_lettuce,_tomato,_fried_egg,_and_mozzarella_cheese_on_Don_Yeyo_bun_-_Close-up.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Argentine burger made with Paty Clásica patty, lettuce, tomato, fried egg, and mozzarella cheese on Don Yeyo bun - Close-up.jpg"
 ],
 "eiffel": [
  "Medium69 (William Crochot)",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Tour_Eiffel_-_20150801_13h38_(10610).jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Tour Eiffel - 20150801 13h38 (10610).jpg"
 ],
 "switch2": [
  "Crisco 1492",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_in_Docking_Console.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Nintendo Switch 2 in Docking Console.jpg"
 ],
 "ps5": [
  "Osh33m",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:PlayStation_5_and_DualSense.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "PlayStation 5 and DualSense.jpg"
 ],
 "iphone": [
  "Andrew from London, UK",
  "CC BY-SA 2.0",
  "https://commons.wikimedia.org/wiki/File:Original_iPhone_docked.jpg",
  "https://creativecommons.org/licenses/by-sa/2.0",
  "Original iPhone docked.jpg"
 ],
 "baguette": [
  "Benoît Prieur",
  "CC0",
  "https://commons.wikimedia.org/wiki/File:Boulangerie_de_Saint-Maurice-de-Beynost_(Ain,_France)_-_des_baguettes_de_pain.JPG",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "Boulangerie de Saint-Maurice-de-Beynost (Ain, France) - des baguettes de pain.JPG"
 ],
 "fordt": [
  "Jackdude101",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Ford_Model_T_-_Serial_No._220,_Built_December_1908.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Ford Model T - Serial No. 220, Built December 1908.jpg"
 ],
 "mac": [
  "Sailko",
  "CC BY 3.0",
  "https://commons.wikimedia.org/wiki/File:Computer_macintosh_128k,_1984_(all_about_Apple_onlus).jpg",
  "https://creativecommons.org/licenses/by/3.0",
  "Computer macintosh 128k, 1984 (all about Apple onlus).jpg"
 ],
 "apple1": [
  "Ed Uthman",
  "CC BY-SA 2.0",
  "https://commons.wikimedia.org/wiki/File:Apple_I_Computer.jpg",
  "https://creativecommons.org/licenses/by-sa/2.0",
  "Apple I Computer.jpg"
 ],
 "passeport": [
  "Nikimura",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:French_Passport_Cover_Image.png",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "French Passport Cover Image.png"
 ],
 "medecin": [
  "Shixart1985",
  "CC BY 2.0",
  "https://commons.wikimedia.org/wiki/File:Female_doctor_uses_stethoscope_on_teddy_bear_to_help_girl_closeup.jpg",
  "https://creativecommons.org/licenses/by/2.0",
  "Female doctor uses stethoscope on teddy bear to help girl closeup.jpg"
 ],
 "tgv": [
  "Florianol45",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:TGV_Duplex_Carmillon_InOui_236_24-01-2023_(2).jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "TGV Duplex Carmillon InOui 236 24-01-2023 (2).jpg"
 ],
 "volant": [
  "Ed Poor at English Wikipedia",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Hand_held_phone_in_car_(color_balanced).JPG",
  "http://creativecommons.org/licenses/by-sa/3.0/",
  "Hand held phone in car (color balanced).JPG"
 ],
 "gameboy": [
  "Evan-Amos",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:Game-Boy-Original.jpg",
  "",
  "Game-Boy-Original.jpg"
 ],
 "walkman": [
  "Anna Gerdén",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Walkman_TPS-L2.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Walkman TPS-L2.jpg"
 ],
 "c64": [
  "Evan-Amos",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:Commodore-64-Computer-FL.jpg",
  "",
  "Commodore-64-Computer-FL.jpg"
 ],
 "ibmpc": [
  "Boffy b",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:IBM_PC_5150.jpg",
  "http://creativecommons.org/licenses/by-sa/3.0/",
  "IBM PC 5150.jpg"
 ],
 "gto": [
  "Sfoskett",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:1962_Ferrari_250_GTO_34_2.jpg",
  "http://creativecommons.org/licenses/by-sa/3.0/",
  "1962 Ferrari 250 GTO 34 2.jpg"
 ],
 "uhlenhaut": [
  "Thomas Vogt from Paderborn, Deutschland",
  "CC BY 2.0",
  "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_300_SLR_Coup%C3%A9,_(Uhlenhaut_Coup%C3%A9)_(51563093995).jpg",
  "https://creativecommons.org/licenses/by/2.0",
  "Mercedes-Benz 300 SLR Coupé, (Uhlenhaut Coupé) (51563093995).jpg"
 ],
 "piano": [
  "John C. Wilett",
  "CC BY-SA 2.0",
  "https://commons.wikimedia.org/wiki/File:Yamaha_grand_piano,_Piano_Recital_2012.jpg",
  "https://creativecommons.org/licenses/by-sa/2.0",
  "Yamaha grand piano, Piano Recital 2012.jpg"
 ],
 "gant": [
  "John Seb Barber from Leeds, UK",
  "CC BY 2.0",
  "https://commons.wikimedia.org/wiki/File:Michael_Jackson_glove_(8229092427).jpg",
  "https://creativecommons.org/licenses/by/2.0",
  "Michael Jackson glove (8229092427).jpg"
 ],
 "louisiane": [
  "Diego Delso",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Bourbon_St,_French_Quarter,_New_Orleans,_USA2.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Bourbon St, French Quarter, New Orleans, USA2.jpg"
 ],
 "notredame": [
  "Dietmar Rabich",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Paris,_Notre_Dame_--_2014_--_1445.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Paris, Notre Dame -- 2014 -- 1445.jpg"
 ],
 "whisky": [
  "JIP",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Macallan_Amber_Scotch_whisky.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Macallan Amber Scotch whisky.jpg"
 ],
 "vin": [
  "PRA",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Bouteille_de_Roman%C3%A9e_Conti.JPG",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Bouteille de Romanée Conti.JPG"
 ],
 "chapeau": [
  "Thesupermat",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Paris_-_Mus%C3%A9e_de_l%27Arm%C3%A9e_-_Chapeau_ayant_appartenu_%C3%A0_Napol%C3%A9on_Bonaparte.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Paris - Musée de l'Armée - Chapeau ayant appartenu à Napoléon Bonaparte.jpg"
 ],
 "violon": [
  "Tarisio Auctions. Violachick68 at English Wikipedia",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Lady_Blunt_top.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Lady Blunt top.jpg"
 ],
 "magenta": [
  "Joseph Baum and William Dallas printers for local postmaster",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:British_Guiana_1856_1c_magenta_stamp.jpg",
  "",
  "British Guiana 1856 1c magenta stamp.jpg"
 ],
 "millau": [
  "Stefan Krause, Germany",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Creissels_et_Viaduct_de_Millau.jpg",
  "https://creativecommons.org/licenses/by-sa/3.0",
  "Creissels et Viaduct de Millau.jpg"
 ],
 "tito": [
  "NASA",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:ISS-02_Soyuz_TM-32_Taxi_crewmembers.jpg",
  "",
  "ISS-02 Soyuz TM-32 Taxi crewmembers.jpg"
 ],
 "rover": [
  "NASA/JPL-Caltech/MSSS",
  "Domaine public",
  "https://commons.wikimedia.org/wiki/File:PIA26574-Mars-PerseveranceRover-Selfie-B-20250510.png",
  "",
  "PIA26574-Mars-PerseveranceRover-Selfie-B-20250510.png"
 ],
 "lennon": [
  "Joost Evers / Anefo",
  "CC0",
  "https://commons.wikimedia.org/wiki/File:John_Lennon_1969_(cropped)-Colorized.jpg",
  "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "John Lennon 1969 (cropped)-Colorized.jpg"
 ],
 "cobain": [
  "The wub",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Kurt_Cobain%27s_Martin_D-18E_guitar,_RCM_Museum.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Kurt Cobain's Martin D-18E guitar, RCM Museum.jpg"
 ],
 "thon": [
  "Fisherman, retouche Papa Lima Whiskey",
  "CC BY-SA 3.0",
  "https://commons.wikimedia.org/wiki/File:Tsukiji_Fish_market_and_Tuna_edit.jpg",
  "http://creativecommons.org/licenses/by-sa/3.0/",
  "Tsukiji Fish market and Tuna edit.jpg"
 ],
 "trex": [
  "Eight heads serpent",
  "CC BY-SA 4.0",
  "https://commons.wikimedia.org/wiki/File:Jane_and_Stan_2.jpg",
  "https://creativecommons.org/licenses/by-sa/4.0",
  "Jane and Stan 2.jpg"
 ]
};
