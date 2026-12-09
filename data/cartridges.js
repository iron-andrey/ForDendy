var Carts = Carts || {};

(function () {

  this.list= [
   {
     "name": "Addams Family",
     "filename": "AddamsFamily",
     "versions": "3"
   },
   {
     "name": "Adventures In The Magic Kingdom",
     "filename": "AdventuresInTheMagicKingdom"
   },
   {
     "name": "Adventure Island 2",
     "filename": "AdventureIsland2"
   },
   {
     "name": "Adventure Island 3",
     "filename": "AdventureIslandIII",
     "versions": "6"
   },
   {
     "name": "Adventures of Lolo 2",
     "filename": "AdventuresOfLolo2"
   },
   {
     "name": "Aladdin",
     "filename": "Aladdin",
     "versions": "5"
   },
   {
     "name": "Aladdin 2",
     "filename": "Aladdin2",
     "versions": "2"
   },
   {
     "name": "Aladdin 3",
     "filename": "Aladdin3"
   },
   {
     "name": "Alien 3",
     "filename": "Alien3",
     "versions": "2"
   },
   {
     "name": "American Race Cars",
     "filename": "AmericanRaceCars",
     "versions": "2"
   },
   {
     "name": "Arkanoid",
     "filename": "Arkanoid",
     "versions": "4"
   },
   {
     "name": "B-Wings",
     "filename": "Bwings"
   },
   {
     "name": "Bad Dudes",
     "filename": "BadDudes"
   },
   {
     "name": "Ball Story",
     "filename": "BallStory"
   },
   {
     "name": "Bartman",
     "filename": "Bartman"
   },
   {
     "name": "Batman",
     "filename": "Batman"
   },
   {
     "name": "Batman 2",
     "filename": "Batman2",
     "versions": "3"
   },
   {
     "name": "Batman Returns",
     "filename": "BatmanReturns",
     "versions": "7"
   },
   {
     "name": "Battle City",
     "filename": "BattleCity",
     "versions": "3"
   },
   {
     "name": "Battleship",
     "filename": "Battleship"
   },
   {
     "name": "Battletoads and Double Dragon",
     "filename": "BattletoadsDoubleDr",
     "versions": "2"
   },
   {
     "name": "Beetlejuice",
     "filename": "Beetlejuice"
   },
   {
     "name": "Best of the Best",
     "filename": "BestOfTheBest",
     "versions": "3"
   },
   {
     "name": "Binary Land",
     "filename": "BinaryLand",
     "versions": "2"
   },
   {
     "name": "Bomber King",
     "filename": "BomberKing"
   },
   {
     "name": "Bomberman",
     "filename": "Bomberman"
   },
   {
     "name": "Brush Roller",
     "filename": "BrushRoller"
   },
   {
     "name": "Bucky O'Hare",
     "filename": "BuckyOHare",
     "versions": "2"
   },
   {
     "name": "Bugs Bunny Crazy Castle",
     "filename": "BugsBunnyCrazyCastle",
     "versions": "2"
   },
   {
     "name": "Bugs Bunny Birthday Blowout",
     "filename": "BugsBunnyBirthdayBlowout"
   },
   {
     "name": "Captain America",
     "filename": "CaptainAmerica",
     "versions": "5"
   },
   {
     "name": "Captain Skyhawk",
     "filename": "CaptainSkyhawk",
     "versions": "3"
   },
   {
     "name": "Castlevania",
     "filename": "Castlevania",
     "versions": "3"
   },
   {
     "name": "Castlevania 2",
     "filename": "Castlevania2"
   },
   {
     "name": "Chase HQ",
     "filename": "ChaseHQ"
   },
   {
     "name": "Chessmaster",
     "filename": "Chessmaster",
     "versions": "3"
   },
   {
     "name": "Chip And Dale",
     "filename": "ChipAndDale",
     "versions": "8"
   },
   {
     "name": "Chip And Dale 2",
     "filename": "ChipAndDale2",
     "versions": "5"
   },
   {
     "name": "Circus Charlie",
     "filename": "CircusCharlie"
   },
   {
     "name": "Contra",
     "filename": "Contra"
   },
   {
     "name": "Contra 24 in 1",
     "filename": "Contra24in1",
     "versions": "2"
   },
   {
     "name": "Contra 4 in 1",
     "filename": "Contra4in1",
     "versions": "3"
   },
   {
     "name": "Cook House",
     "filename": "CookHouse"
   },
   {
     "name": "Crash Dummies",
     "filename": "CrashDummies"
   },
   {
     "name": "Crossfire",
     "filename": "Crossfire",
     "versions": "4"
   },
   {
     "name": "Darkman",
     "filename": "Darkman"
   },
   {
     "name": "Darkwing Duck",
     "filename": "DarkwingDuck",
     "versions": "7"
   },
   {
     "name": "Darkwing Duck 2",
     "filename": "DarkwingDuck2"
   },
   {
     "name": "Digger",
     "filename": "Digger",
     "versions": "4"
   },
   {
     "name": "Disneyland Adventures 2",
     "filename": "DisneylandAdventures2",
     "versions": "3"
   },
   {
     "name": "Dodgeball",
     "filename": "Dodgeball"
   },
   {
     "name": "Donald Land",
     "filename": "DonaldLand"
   },
   {
     "name": "Donkey Kong",
     "filename": "DonkeyKong"
   },
   {
     "name": "Double Dragon 2",
     "filename": "DoubleDragon2",
     "versions": "2"
   },
   {
     "name": "Double Dragon 3",
     "filename": "DoubleDragon3",
     "versions": "2"
   },
   {
     "name": "Double Dribble",
     "filename": "DoubleDribble",
     "versions": "2"
   },
   {
     "name": "Dracula",
     "filename": "Dracula",
     "versions": "2"
   },
   {
     "name": "Dragon's Lair",
     "filename": "DragonsLair"
   },
   {
     "name": "Dragonball",
     "filename": "Dragonball"
   },
   {
     "name": "Dream Master",
     "filename": "DreamMaster",
     "versions": "3"
   },
   {
     "name": "Dr.Mario",
     "filename": "DrMario",
     "versions": "2"
   },
   {
     "name": "Duck Hunt",
     "filename": "DuckHunt",
     "versions": "2"
   },
   {
     "name": "Duck Tales",
     "filename": "DuckTales",
     "versions": "5"
   },
   {
     "name": "Duck Tales 2",
     "filename": "DuckTales2",
     "versions": "4"
   },
   {
     "name": "Dunk Heroes",
     "filename": "DunkHeroes"
   },
   {
     "name": "Eliminator Boat Duel",
     "filename": "BoatDuel"
   },
   {
     "name": "Excite Bike",
     "filename": "ExciteBike"
   },
   {
     "name": "FBI Policeman 2 (Golgo 13)",
     "filename": "FBIPoliceman"
   },
   {
     "name": "F1 Race",
     "filename": "F1Race",
     "versions": "2"
   },
   {
     "name": "F1 Sensation",
     "filename": "F1Sensation",
     "versions": "3"
   },
   {
     "name": "Felix The Cat",
     "filename": "FelixTheCat",
     "versions": "3"
   },
   {
     "name": "Ferrari",
     "filename": "Ferrari",
     "versions": "4"
   },
   {
     "name": "Final Mission",
     "filename": "FinalMission"
   },
   {
     "name": "Fire Bird",
     "filename": "FireBird"
   },
   {
     "name": "Flash And Batman",
     "filename": "FlashAndBatman"
   },
   {
     "name": "Flintstones, The - The Rescue of Dino and Hoppy",
     "filename": "TheFlintstones",
     "versions": "2"
   },
   {
     "name": "Flintstones, The - The Surprise at Dinosaur Peak",
     "filename": "Flintstones2"
   },
   {
     "name": "G.I. Joe 2",
     "filename": "GIJoe2"
   },
   {
     "name": "Galaga",
     "filename": "Galaga",
     "versions": "2"
   },
   {
     "name": "New Ghostbusters 2",
     "filename": "Ghostbusters2"
   },
   {
     "name": "Ghosts And Goblins",
     "filename": "GhostsAndGoblins",
     "versions": "4"
   },
   {
     "name": "Goal!",
     "filename": "Goal"
   },
   {
     "name": "Gold Medal",
     "filename": "GoldMedal"
   },
   {
     "name": "Golden Axe 4",
     "filename": "GoldenAxe4"
   },
   {
     "name": "Goonies",
     "filename": "Goonies",
     "versions": "2"
   },
   {
     "name": "Gun Dec",
     "filename": "GunDec"
   },
   {
     "name": "Gotcha",
     "filename": "Gotcha"
   },
   {
     "name": "Green Beret",
     "filename": "GreenBeret",
     "versions": "3"
   },
   {
     "name": "Heavy Barrel",
     "filename": "HeavyBarrel"
   },
   {
     "name": "Highway Star",
     "filename": "HighwayStar",
     "versions": "4"
   },
   {
     "name": "Hogan's Alley",
     "filename": "HogansAlley"
   },
   {
     "name": "Hook",
     "filename": "Hook",
     "versions": "2"
   },
   {
     "name": "Hunt For Red October",
     "filename": "HuntForRedOctober",
     "versions": "2"
   },
   {
     "name": "Ice Climber",
     "filename": "IceClimber",
     "versions": "2"
   },
   {
     "name": "Immortal",
     "filename": "Immortal"
   },
   {
     "name": "Iron Tank",
     "filename": "IronTank"
   },
   {
     "name": "Jackal",
     "filename": "Jackal",
     "versions": "5"
   },
   {
     "name": "Jackie Chan",
     "filename": "JackieChan",
     "versions": "3"
   },
   {
     "name": "James Bond Jr",
     "filename": "JamesBondJr",
     "versions": "2"
   },
   {
     "name": "Jetsons, The",
     "filename": "TheJetsons",
     "versions": "2"
   },
   {
     "name": "Joe And Mac",
     "filename": "JoeAndMac"
   },
   {
     "name": "Jumpin Kid",
     "filename": "JumpinKid"
   },
   {
     "name": "Jungle Book",
     "filename": "JungleBook",
     "versions": "2"
   },
   {
     "name": "Jurassic Park",
     "filename": "JurassicPark",
     "versions": "5"
   },
   {
     "name": "Kage",
     "filename": "Kage",
     "versions": "2"
   },
   {
     "name": "Karateka",
     "filename": "Karateka"
   },
   {
     "name": "Kid Kool",
     "filename": "KidKool"
   },
   {
     "name": "Knight Rider",
     "filename": "KnightRider"
   },
   {
     "name": "Kitty Cat",
     "filename": "KittyCat"
   },
   {
     "name": "Konamic Sports In Seoul",
     "filename": "KonamicSportsInSeoul"
   },
   {
     "name": "Last Ninja",
     "filename": "LastNinja"
   },
   {
     "name": "Legend Of Kage",
     "filename": "LegendOfKage"
   },
   {
     "name": "Lemmings",
     "filename": "Lemmings",
     "versions": "2"
   },
   {
     "name": "Life Force",
     "filename": "LifeForce"
   },
   {
     "name": "Little Mermaid",
     "filename": "LittleMermaid",
     "versions": "5"
   },
   {
     "name": "Little Ninja Brothers",
     "filename": "LittleNinjaBrothers"
   },
   {
     "name": "Mach Rider",
     "filename": "MachRider",
     "versions": "5"
   },
   {
     "name": "Magic Jewelry",
     "filename": "MagicJewelry"
   },
   {
     "name": "Magical Doropie",
     "filename": "MagicalDoropie"
   },
   {
     "name": "Mappy",
     "filename": "Mappy",
     "versions": "2"
   },
   {
     "name": "Mario Bros",
     "filename": "MarioBros"
   },
   {
     "name": "Mario Fighter",
     "filename": "MarioFighter",
     "versions": "3"
   },
   {
     "name": "Max Warrior",
     "filename": "MaxWarrior"
   },
   {
     "name": "Mechanized Attack 2",
     "filename": "MechanizedAttack2",
     "versions": "5"
   },
   {
     "name": "Metal Gear",
     "filename": "MetalGear"
   },
   {
     "name": "Mickey Mouse",
     "filename": "MickeyMouse",
     "versions": "3"
   },
   {
     "name": "Mickey Mouse 3",
     "filename": "MickeyMouse3",
     "versions": "4"
   },
   {
     "name": "Mickey Mouse In Numberland",
     "filename": "MickeyInNumberland"
   },
   {
     "name": "Mickey Mouse Safari in Letterland",
     "filename": "MickeyMouseSafari",
     "versions": "4"
   },
   {
     "name": "Mighty Final Fight",
     "filename": "MightyFinalFight"
   },
   {
     "name": "Miracle Ropit's Adventure In 2100",
     "filename": "MiracleRopitsAdventureIn2100"
   },
   {
     "name": "Mission Impossible",
     "filename": "MissionImpossible",
     "versions": "3"
   },
   {
     "name": "Monster Truck Rally",
     "filename": "MonsterTruckRally"
   },
   {
     "name": "Mortal Amrs (Codename Viper)",
     "filename": "MortalAmrs"
   },
   {
     "name": "Mortal Kombat 3",
     "filename": "MortalKombat3"
   },
   {
     "name": "Mortal Kombat IV",
     "filename": "MortalKombatIV"
   },
   {
     "name": "Nekketsu Downtown Monogatari",
     "filename": "NekketsuDowntownMonogatari",
     "versions": "2"
   },
   {
     "name": "New Ghostbusters 2",
     "filename": "NewGhostbusters2_v2"
   },
   {
     "name": "Nigel Mansell's World Championship Challenge",
     "filename": "NigelMansellsWorldChampionshipChallenge"
   },   
   {
     "name": "Ninja Cat",
     "filename": "NinjaCat"
   },
   {
     "name": "Ninja Ryukendn 2",
     "filename": "NinjaGaiden2"
   },
   {
     "name": "Ninja Ryukendn 4",
     "filename": "NinjaRyukendn4"
   },
   {
     "name": "NYankies",
     "filename": "NYankies"
   },
   {
     "name": "Operation Wolf",
     "filename": "OperationWolf",
     "versions": "4"
   },
   {
     "name": "Pacman",
     "filename": "Pacman",
     "versions": "2"
   },
   {
     "name": "Poker",
     "filename": "Poker"
   },
   {
     "name": "Power Blade",
     "filename": "PowerBlade"
   },
   {
     "name": "Power Blazer",
     "filename": "PowerBlazer"
   },
   {
     "name": "Prince Of Persia",
     "filename": "PrinceOfPersia",
     "versions": "7"
   },
   {
     "name": "Punisher, The",
     "filename": "Punisher"
   },
   {
     "name": "Punch Out",
     "filename": "PunchOut",
     "versions": "2"
   },
   {
     "name": "Rambo",
     "filename": "Rambo",
     "versions": "2"
   },
   {
     "name": "Ren And Stimpy Show Buckeroos",
     "filename": "RenAndStimpyShow",
     "versions": "2"
   },
   {
     "name": "Revolution Heroes",
     "filename": "RevolutionHeroes"
   },
   {
     "name": "Road Fighter",
     "filename": "RoadFighter",
     "versions": "3"
   },
   {
     "name": "Robocop",
     "filename": "Robocop"
   },
   {
     "name": "Robocop 2",
     "filename": "Robocop2",
     "versions": "5"
   },
   {
     "name": "Robocop 4",
     "filename": "Robocop4",
     "versions": "3"
   },
   {
     "name": "Rockman",
     "filename": "Rockman"
   },
   {
     "name": "Rockman 4",
     "filename": "Rockman4"
   },
   {
     "name": "SaintSeiya",
     "filename": "SaintSeiya"
   },
   {
     "name": "Sesame Street 123 ABC",
     "filename": "SesameStreet123ABC"
   },
   {
     "name": "Shooting Range",
     "filename": "ShootingRange"
   },
   {
     "name": "Side Pocket",
     "filename": "SidePocket",
     "versions": "4"
   },
   {
     "name": "Sky Destroyer",
     "filename": "SkyDestroyer",
     "versions": "6"
   },
   {
     "name": "Soccer",
     "filename": "Soccer"
   },
   {
     "name": "Solomon's Key",
     "filename": "SolomonKey_v3"
   },
   {
     "name": "Solomon's Key 2",
     "filename": "SolomonsKey2",
     "versions": "4"
   },
   {
     "name": "Spiderman",
     "filename": "Spiderman"
   },
   {
     "name": "Star Force",
     "filename": "StarForce",
     "versions": "2"
   },
   {
     "name": "Star Trek: The Next Generation",
     "filename": "StarTrek"
   },
   {
     "name": "Stick Hunter",
     "filename": "StickHunter",
     "versions": "3"
   },
   {
     "name": "Street Fighter IV",
     "filename": "StreetFighterIV"
   },
   {
     "name": "Super Basketball",
     "filename": "SuperBasketball",
     "versions": "3"
   },
   {
     "name": "Super Contra (6 in 1)",
     "filename": "SuperContra6in1",
     "versions": "4"
   },
   {
     "name": "Super Contra",
     "filename": "SuperContra"
   },
   {
     "name": "Super Contra 24 in 1",
     "filename": "SuperContra24in1"
   },
   {
     "name": "Super Fighter 3",
     "filename": "SuperFighter3"
   },
   {
     "name": "Super Fighter IV",
     "filename": "SuperFighterIV",
     "versions": "2"
   },
   {
     "name": "Super Mario Bros",
     "filename": "SuperMario",
     "versions": "5"
   },
   {
     "name": "Super Mario Bros 2",
     "filename": "SuperMarioBros2"
   },
   {
     "name": "Super Mario Bros 3",
     "filename": "SuperMarioBros3",
     "versions": "4"
   },
   {
     "name": "Super Mario Bros 6",
     "filename": "SuperMarioBros6"
   },
   {
     "name": "Super Mario Bros 13",
     "filename": "SuperMarioBros13"
   },
   {
     "name": "Super Mario Bros 16 (Joe And Mac hack)",
     "filename": "SuperMarioBros16",
     "versions": "3"
   },
   {
     "name": "Super Spy Hunter",
     "filename": "SuperSpyHunter"
   },
   {
     "name": "Superman",
     "filename": "superman"
   },
   {
     "name": "Superman",
     "filename": "Superman_v2"
   },
   {
     "name": "Super Resque Robocop 3 (Shatterhand)",
     "filename": "SuperResqueRobocop3",
     "versions": "4"
   },
   {
     "name": "Sword Master",
     "filename": "SwordMaster"
   },
   {
     "name": "TaleSpin",
     "filename": "TaleSpin",
     "versions": "6"
   },
   {
     "name": "Tecmo NBA Basketball",
     "filename": "TecmoNBABasketball"
   },
   {
     "name": "Teenage Mutant Ninja Turtles",
     "filename": "tmnt",
     "versions": "4"
   },
   {
     "name": "Teenage Mutant Ninja Turtles 2",
     "filename": "tmnt2",
     "versions": "8"
   },
   {
     "name": "Teenage Mutant Ninja Turtles 3",
     "filename": "tmnt3",
     "versions": "11"
   },
   {
     "name": "Teenage Mutant Ninja Turtles Tournament Fighters",
     "filename": "tmnt4",
     "versions": "3"
   },
   {
     "name": "Tennis",
     "filename": "Tennis",
     "versions": "6"
   },
   {
     "name": "Terminator",
     "filename": "Terminator"
   },
   {
     "name": "Terminator 2",
     "filename": "Terminator2",
     "versions": "3"
   },
   {
     "name": "Tetris",
     "filename": "Tetris",
     "versions": "3"
   },
   {
     "name": "The Goonies",
     "filename": "TheGoonies"
   },
   {
     "name": "Time Diver",
     "filename": "TimeDiver"
   },
   {
     "name": "Time Diver Avenger",
     "filename": "TimeDiverAvenger"
   },
   {
     "name": "Tiny Toon Adventures",
     "filename": "TinyToonAdventures",
     "versions": "5"
   },
   {
     "name": "Tiny Toon 2",
     "filename": "TinyToon2",
     "versions": "5"
   },
   {
     "name": "Total Recall",
     "filename": "TotalRecall"
   },
   {
     "name": "To The Earth",
     "filename": "ToTheEarth",
     "versions": "2"
   },
   {
     "name": "Toki",
     "filename": "Toki"
   },
   {
     "name": "Tom And Jerry",
     "filename": "TomAndJerry",
     "versions": "9"
   },
   {
     "name": "Top Gun",
     "filename": "TopGun",
     "versions": "3"
   },
   {
     "name": "Top Gun 2",
     "filename": "TopGun2",
     "versions": "5"
   },
   {
     "name": "Top Gun 3",
     "filename": "TopGun3",
     "versions": "3"
   },
   {
     "name": "Totally Rad",
     "filename": "TotallyRad"
   },
   {
     "name": "Treasure Master",
     "filename": "TreasureMaster"
   },
   {
     "name": "Trojan",
     "filename": "Trojan"
   },
   {
     "name": "Twin Bee",
     "filename": "TwinBee"
   },
   {
     "name": "Twin Eagle",
     "filename": "TwinEagle"
   },
   {
     "name": "Ultimate Stuntman",
     "filename": "UltimateStuntman"
   },
   {
     "name": "Urban Champion",
     "filename": "UrbanChampion"
   },
   {
     "name": "Urban Strike (Cobra Command hack)",
     "filename": "UrbanStrike",
     "versions": "2"
   },
   {
     "name": "Werewolf",
     "filename": "Werewolf",
     "versions": "2"
   },
   {
     "name": "Wild Beast Battle",
     "filename": "WildBeastBattle"
   },
   {
     "name": "Wild Gunman",
     "filename": "WildGunman"
   },
   {
     "name": "World Rally Championship",
     "filename": "WorldRallyChampionship"
   },
   {
     "name": "World Cup Soccer",
     "filename": "WorldCupSoccer",
     "versions": "2"
   },
   {
     "name": "Wrecking Crew",
     "filename": "WreckingCrew",
     "versions": "3"
   },
   {
     "name": "Yie Ar Kung Fu",
     "filename": "YieArKungFu"
   },
   {
     "name": "Young Indiana Jones",
     "filename": "YoungIndianaJones",
     "versions": "4"
   },
   {
     "name": "Zen Intergalactic Ninja",
     "filename": "ZenIntergalacticNinja"
   },   
   {
     "name": "Zombie Nation",
     "filename": "ZombieNation"
   },
   {
     "name": "Teenage Mutant Ninja Turtles 2, Teenage Mutant Ninja Turtles 3",
     "filename": "tmnt23",
     "versions": "4",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (0216): Red Pig, Chip and Dale",
     "filename": "2in1_0216",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (DS05): Castle of Dragon, Stick Hunter",
     "filename": "2in1_ds05",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (FQ-001): Felix vs Jerry, Darkwing Duck 2",
     "filename": "2in1_fq001",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (MQ-001): Psy Buster, American Race Cars",
     "filename": "2in1_mq001",
     "type":"multicart"
   },
   {
     "name": "2 in 1: Double Dragon 3, Super Contra",
     "filename": "2in1_n1",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (RA-003): Punisher, Hunt For Red October",
     "filename": "2in1_RA003",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (S120): FBI Policemen 2, Sword Master",
     "filename": "2in1_S120",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (SY55): Zombie Nation, Low G Man",
     "filename": "2in1_sy55",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (TG-004): Power Blade 2, Cliffhanger",
     "filename": "2in1_tg-004",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (TH627): Terminator 2, Top Gun 2",
     "filename": "2in1_th627",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (XA-002): Urban Strike, GhostBusters 2",
     "filename": "2in1_xa-002",
     "type":"multicart"
   },
   {
     "name": "2 in 1: Silk Worm, 1945",
     "filename": "2in1_1945",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (JP25): Joe and Mac, Banana Prince",
     "filename": "2in1_jp25",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (JT01): Jurassic Park, Felix The Cat",
     "filename": "2in1_jt01",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (bs22): Boxing, World Cup Soccer",
     "filename": "2in1_bs22",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (lw-002): Batman, Darkwing Duck 2",
     "filename": "2in1_lw002",
     "type":"multicart"
   },
   {
     "name": "2 in 1: Operation Wolf, Space Shadow",
     "filename": "2in1_uzi",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (AF003): Tiger Heli, Ninja 4",
     "filename": "2in1_AF003",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (AG001): Prince of Persia, Top Gun 3",
     "filename": "2in1_AG001",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (CH15): Jurassic Park, Home Alone 2",
     "filename": "2in1_CH15",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (DA35): Jackie Chan, Alien 3",
     "filename": "2in1_DA35",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (DA55): Dr. Mario, Adventure Island",
     "filename": "2in1_DA55",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (HA002): Chip And Dale 3, Ghostbusters 2",
     "filename": "2in1_HA002",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (LC003): Lion King, Max Warrior",
     "filename": "2in1_LC003",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (LU-001): Tom And Jerry, Golden Axe 4",
     "filename": "2in1_lu001",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (NA-008): Werewolf 2, GhostBusters 2",
     "filename": "2in1_NA008",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (SH-002): Jungle Book, Darkwing Duck 2",
     "filename": "2in1_SH002",
     "type":"multicart"
   },
   {
     "name": "2 in 1 (WN-001): Felix vs Jerry, Chase HQ",
     "filename": "2in1_WN001",
     "type":"multicart"
   },
   {
     "name": "2 in 1: Spartan II, Double Dragon 3",
     "filename": "2in1SpartanII",
     "type":"multicart"
   },
   {
     "name": "3 Eyes (Mitsume Ga Tooru)",
     "filename": "3Eyes",
     "type":"multicart"
   },
   {
     "name": "3 in 1 (BS 129): Spiderman, Flintstones, Battletoads",
     "filename": "3in1_bs129",
     "type":"multicart"
   },
   {
     "name": "3 in 1 (CM-016): Teenage Mutant Ninja Turtles 3, Robocop 4, Chip and Dale",
     "filename": "3in1_cm016",
     "type":"multicart"
   },
   {
     "name": "3 in 1 (CM-017): Teenage Mutant Ninja Turtles 3, Darkwing Duck, Chip and Dale",
     "filename": "3in1_cm017",
     "type":"multicart"
   },
   {
     "name": "3 in 1 (DG-002): Battletoads and Double Dragon, Stick Hunter, Rambo",
     "filename": "3in1_DG002",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (AP010): Power Rangers, Silver Surfer, Treasure Master, Urban Strike",
     "filename": "4in1_ap010",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (AK-049): Eliminator Boat Duel, The Untouchables, Robocomp 4, Ghostbusters 2",
     "filename": "4in1_ak049",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (AQ-001): Little Mermaid, Duck Tales 2, Prince of Persia, Top Gun 2",
     "filename": "4in1_aq001",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (AR-002): Darkwing Duck 2, Tom and Jerry, The Hunt for Red October, Chase HQ",
     "filename": "4in1_ar002",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (FB-06): Dream Master, Contra 6, Mitsume Gaa toru, Flash and Batman",
     "filename": "4in1_FB06",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (CK-014): Darkwing Duck, Robocop 4, Tale Spin, Chip and Dale",
     "filename": "4in1_ck014",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (CK-015): Contra 6, Darkwing Duck, Robocop 4, Crossfire",
     "filename": "4in1_ck015",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (CK-018): Chip and Dale, Chip and Dale 2, Operation Wolf, Tale Spin",
     "filename": "4in1_ck018",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (CK-020): Darkwing Duck, Chip and Dale 2, Super Contra, Toxic Crusaders",
     "filename": "4in1_ck020",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (CK-024): Darkwing Duck, Tom and Jerry,  Chip and Dale, Zen Intergalactic Ninja",
     "filename": "4in1_ck024",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (CT-099): Little Mermaid, Prince of Persia, Duck Tales 2, Top Gun 3",
     "filename": "4in1_ct099",
     "type":"multicart"
   },
   {
     "name": "4 in 1: Teenage Mutant Ninja Turtles Tournament Fighters, Jurassic Bros, Mighty Final Fight, Chip and Dale 2",
     "filename": "4in1_n1",
     "type":"multicart"
   },
   {
     "name": "4 in 1(PU-001): X-Men, Prince of Persia, Rambo, Stick Hunter",
     "filename": "4in1_pu001",
     "type":"multicart"
   },
   {
     "name": "4 in 1(TR21): Tetris 2, Super Mario Bros, Circus Charlie, Sky Destroyer",
     "filename": "4in1_TR21",
     "type":"multicart"
   },
   {
     "name": "4 in 1(TS42): Street Fighter 2, Teenage Mutant Ninja Turtles Tournament Fighters, Super Contra, Dream Master",
     "filename": "4in1_TS42",
     "type":"multicart"
   },
   {
     "name": "4 in 1: Tetris 1, Tetris 2, Flipull, Adventure Island",
     "filename": "4in1_tetris",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "4 in 1: Darkwing Duck, Robocop, Tom and Jerry, Chip and Dale",
     "filename": "4in1_darkwing",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (SP777): Robocop, Robocop 3, Super Contra, Super Contra 6",
     "filename": "4in1_sp777",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (st402): TaleSpin, Chip And Dale, Robocop 4, Silkworm",
     "filename": "4in1_st402",
     "type":"multicart"
   },
   {
     "name": "4 in 1: Darkwing Duck, Tom and Jerry, Robocop, Chip And Dale",
     "filename": "multi_superhik1",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (ST403): Duck Tales 2, Side Pocket, Contra, Castlevania",
     "filename": "4in1_st403",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (JB-3004): Darkwing Duck, Rocking Cats, Indiana Jones, Robocop 4",
     "filename": "4in1_JB3004",
     "type":"multicart"
   },
   {
     "name": "4 in 1 (JY-002): Teenage Mutant Ninja Turtles Tournament Fighters, Tiny Toon, Ninja Cat, Captain America",
     "filename": "4in1_jy002",
     "type":"multicart"
   },
   {
     "name": "5 in 1 (MU005): Little Mermaid, Ultimate Stuntman, Big Nose, Robin Hood, Battletoads",
     "filename": "5in1_MU005",
     "type":"multicart"
   },
   {
     "name": "5 in 1 (WK03): Aladdin, Contra Force, Karate Kid, World Cup Soccer, Dr. Mario",
     "filename": "5in1_WK03",
     "type":"multicart"
   },
   {
     "name": "7 in 1 (CM-011): 7 in 1: Darkwing Duck, TaleSpin, Chip and Dale, Spy vs Spy, Mickey Mouse, Seicross, Magic Block",
     "filename": "7in1_cm011",
     "type":"multicart"
   },
   {
     "name": "7 in 1 (CM-021): Ninja Cat, Darkwing Duck, Teenage Mutant Ninja Turtles, Castle Excellent, Solomon Key 2, Ghost Busters, Karate Kid",
     "filename": "7in1_cm021",
     "type":"multicart"
   },
   {
     "name": "8 in 1 (AB001): Prince of Persia, Contra, Duck Tales 2, Green Beret, Jackal, Fire Fighter, Mermaid, Side Pocket",
     "filename": "8in1_ab001",
     "type":"multicart"
   },
   {
     "name": "8 in 1 (RQ-168): Little Mermaid, Top Gun, Prince of Persia, F1 Race, Donkey Kong 3, Wild Gunman, Sky Destroyer, Galaxian",
     "filename": "8in1_RQ168",
     "type":"multicart"
   },
   {
     "name": "8 in 1 (b-302): Contra, Life Force, Rush'n Attack, Side Pocket, Gun Smoke, Jackal, Son Son 2, Firebird",
     "filename": "8in1_b302",
     "type":"multicart"
   },
   {
     "name": "8 in 1 (8A03): Ice Climber, Warpman, Galaza, Front Line",
     "filename": "8in1_8A03",
     "type":"multicart"
   },
   {
     "name": "8 in 1: Dr.Mario, Quarth, Tetris, Tetris 2, Adventure Island, Chinese Chess, Flipull, Arkanoid",
     "filename": "8in1Square",
     "type":"multicart"
   },
   
   {
     "name": "20 in 1: Bomberman, Hogan's Alley, Duck Hunt, Wild Gunman",
     "filename": "20in1",
     "type":"multicart"
   },
   {
     "name": "20 in 1: Super Mario Bros, Twin Bee, B-Wings, 1942, Bomberman, Star Force, Mappy, Baseball, Pinball, Galaga, Urban Champion, Battle City, Macross, Circus Charlie, Excite Bike, Combat, Exerion, Pacman, Joust",
     "filename": "20in1_2",
     "type":"multicart"
   },
   {
     "name": "21 in 1 (21A2): Pacman, Devil World, Road Fighter, Tank",
     "filename": "21in1_21a2",
     "type":"multicart"
   },
   {
     "name": "21 in 1 (21V5): Gradign, Adventure Island, New Human, Bomberman",
     "filename": "21in1_21v5",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "21 in 1: Wrecking Crew, Chexder, Xevious, Binary Land",
     "filename": "21in1_n2",
     "type":"multicart"
   },
   {
     "name": "21 in 1 (21A1): Galaxian, Combat, Front Line, Binary Land",
     "filename": "21in1_21A1",
     "type":"multicart"
   },
   {
     "name": "28 in 1",
     "filename": "28in1",
     "type":"multicart"
   },
   {
     "name": "32 in 1: Pacman, Popeye, Mario Bros, Galaga, Star Force, Road Fighter, Wirestyle, Sky Destroyer",
     "filename": "32in1",
     "type":"multicart"
   },
   {
     "name": "35 in 1: Duck Hunt, Clay Shoot, Hogan Alley, Wild Gunman, Gang, Tank",
     "filename": "35in1_DendyJuniorBundle",
     "type":"multicart"
   },
   {
     "name": "35 in 1:",
     "filename": "35in1_version2",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "35 in 1: Duck Hunt, Clay Shoot, Hogan Alley, Wild Gunman, Gang, Tank",
     "filename": "35in1super",
     "type":"multicart"
   },
   {
     "name": "35 in 1: Galaxian, Popeye, Adventure Island, Tank",
     "filename": "35in1_version3",
     "type":"multicart"
   },
   {
     "name": "36 in 1: Ice Climber, Binary Land, Galaxian, Formation Z",
     "filename": "36in1",
     "type":"multicart"
   },
   {
     "name": "36 in 1: Galaxian, Balloon Fight, Ninja, Antarctic Adventure, Tank 1990, Road Fighter, Exerion",
     "filename": "36in1_v2",
     "type":"multicart"
   },
   {
     "name": "58 in 1",
     "filename": "58in1_1998R2",
     "type":"multicart"
   },
   {
     "name": "64 in 1",
     "filename": "64in1_93",
     "type":"multicart"
   },
   {
     "name": "76 in 1: Pinball, Urban Champion, Dig Dug, Excite Bike, Mappy, Circus Charlie, Waterpipe 1, Waterpipe 2, Big Apes 3, Tennis, Antarctic Adventure, Macross, Kung Fu, Combat, F1 Race, Road Fighter, Exerion, Twin Bee, Star Force, Formation Z, B-Wings, Ice Climber, Battle City, Mahjong 4, Bomberman, Pacman, Galaza, Front Line, Zippy Race, Popeye, Milk Nuts, 1942, Othello, Lode Runner, Lode Runner 2, Base Ball, Lunar Ball, Ninja , Millipede, Arabian, Balloon Fight, Chack'n'Pop, Galaxian, Sky Destroyer, Mahjong 2, Devil World, Binary Land, Pooyan, Warpman, Big Apes 1, Big Apes 2, Helicopter, Ninja 2, Clu Clu Land, City Connection, Burger Time, Golf, Gobang, Wrestle, Star Buster, Karateka, Duck Hunt, Wild Gunman, Hogan Alley, Mach Rider, King of Ghost, Gyrodine, Ninja 3, Mag-Max, Spartan, Wrecking Crew, Elevator Action, Xevious, Arkanoid, Galg, Tetris 2",
     "filename": "76in1Super",
     "type":"multicart"
   },
   {
     "name": "120 in 1 (из комплекта Dendy Classic)",
     "filename": "120in1",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "168 in 1",
     "filename": "168in1",
     "type":"multicart"
   },
   {
     "name": "200 in 1",
     "filename": "200in1_94",
     "type":"multicart"
   },
   {
     "name": "300 in 1",
     "filename": "300in1",
     "type":"multicart"
   },
   {
     "name": "400 in 1",
     "filename": "400in1_ch022",
     "versions": "2",
     "type":"multicart"
   },
   {
     "name": "400 in 1",
     "filename": "400in1_new",
     "type":"multicart"
   },
   {
     "name": "800 in 1",
     "filename": "800in1",
     "type":"multicart"
   },
   {
     "name": "999 in 1",
     "filename": "999in1",
     "type":"multicart"
   },
   {
     "name": "3500 in 1",
     "filename": "3500in1",
     "type":"multicart"
   },
   {
     "name": "5000 in 1",
     "filename": "5000in1_93",
     "type":"multicart"
   },
   {
     "name": "5000 in 1",
     "filename": "5000in1",
     "type":"multicart"
   },
   {
     "name": "5000 in 1",
     "filename": "5000in1v3",
     "type":"multicart"
   },
   {
     "name": "12000 in 1",
     "filename": "12000in1",
     "type":"multicart"
   },
   {
     "name": "52000 in 1",
     "filename": "52000in1",
     "type":"multicart"
   },
   {
     "name": "60000 in 1",
     "filename": "60000in1",
     "type":"multicart"
   }
  ]
}).apply(Carts);