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
 ]
};
