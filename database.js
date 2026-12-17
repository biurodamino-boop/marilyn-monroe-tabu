// Zero Presji Show — rozbudowana zewnętrzna baza treści gry
// Zachowano nazwy pul i strukturę pól używaną przez index.html.
// Pula spyQuestions zawiera pełne 200 pytań; pole question w spy
// zapewnia zgodność ze starszą logiką losowania lokalizacji.

export const DECK = {
  "marilyn": [
    {
      "word": "Robert Lewandowski",
      "forbidden": [
        "Bayern",
        "Barcelona",
        "napastnik"
      ]
    },
    {
      "word": "Iga Świątek",
      "forbidden": [
        "Raszyn",
        "Roland Garros",
        "kort"
      ]
    },
    {
      "word": "Kylian Mbappé",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Cristiano Ronaldo",
      "forbidden": [
        "Al-Nassr",
        "Siuuu",
        "Portugalczyk"
      ]
    },
    {
      "word": "Lionel Messi",
      "forbidden": [
        "Argentyna",
        "Inter Miami",
        "Złota Piłka"
      ]
    },
    {
      "word": "Robert Kubica",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Adam Małysz",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Kamil Stoch",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Dawid Kubacki",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Ewa Swoboda",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Aryna Sabalenka",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Rafael Nadal",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Novak Djoković",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Carlos Alcaraz",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Serena Williams",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Naomi Osaka",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "LeBron James",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Michael Jordan",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Stephen Curry",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Shaquille O’Neal",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Mike Tyson",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Muhammad Ali",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Conor McGregor",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Floyd Mayweather",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Usain Bolt",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Michael Phelps",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Lewis Hamilton",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Max Verstappen",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Fernando Alonso",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Lando Norris",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Tiger Woods",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "David Beckham",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Zlatan Ibrahimović",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Erling Haaland",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Jude Bellingham",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Harry Kane",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Neymar",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Vinícius Júnior",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Wayne Rooney",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Marta",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Alexia Putellas",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Agnieszka Radwańska",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Justyna Kowalczyk",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Andrzej Gołota",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Mariusz Pudzianowski",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Joanna Jędrzejczyk",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Jan Błachowicz",
      "forbidden": [
        "kibice",
        "zawody",
        "sezon"
      ]
    },
    {
      "word": "Israel Adesanya",
      "forbidden": [
        "puchar",
        "zwycięstwo",
        "mecz"
      ]
    },
    {
      "word": "Tyson Fury",
      "forbidden": [
        "stadion",
        "medal",
        "rekord"
      ]
    },
    {
      "word": "Anthony Joshua",
      "forbidden": [
        "trening",
        "drużyna",
        "boisko"
      ]
    },
    {
      "word": "Taylor Swift",
      "forbidden": [
        "Eras Tour",
        "Swifties",
        "Shake It Off"
      ]
    },
    {
      "word": "Beyoncé",
      "forbidden": [
        "Destiny’s Child",
        "Single Ladies",
        "BeyHive"
      ]
    },
    {
      "word": "Rihanna",
      "forbidden": [
        "Fenty",
        "Umbrella",
        "Barbados"
      ]
    },
    {
      "word": "Shakira",
      "forbidden": [
        "Waka Waka",
        "Kolumbia",
        "biodra"
      ]
    },
    {
      "word": "Adele",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Lady Gaga",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Dua Lipa",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Billie Eilish",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Ariana Grande",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Miley Cyrus",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Madonna",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Britney Spears",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Justin Bieber",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Ed Sheeran",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Harry Styles",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "The Weeknd",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Drake",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Eminem",
      "forbidden": [
        "Slim Shady",
        "Detroit",
        "Lose Yourself"
      ]
    },
    {
      "word": "Snoop Dogg",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Jay-Z",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Kendrick Lamar",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Kanye West",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Post Malone",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Bruno Mars",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Bad Bunny",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Jennifer Lopez",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Selena Gomez",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Ryszard Riedel",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Dawid Podsiadło",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Sanah",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Doda",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Maryla Rodowicz",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Michał Wiśniewski",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Krzysztof Zalewski",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Quebonafide",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Taco Hemingway",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Mata",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Bedoes",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Young Leosia",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Kizo",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Bambi",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Mrozu",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Andrzej Piaseczny",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Margaret",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Sylwia Grzeszczak",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Kasia Nosowska",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Freddie Mercury",
      "forbidden": [
        "Queen",
        "Zanzibar",
        "Live Aid"
      ]
    },
    {
      "word": "Michael Jackson",
      "forbidden": [
        "Moonwalk",
        "Thriller",
        "Neverland"
      ]
    },
    {
      "word": "Prince",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "David Bowie",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Elvis Presley",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Whitney Houston",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Amy Winehouse",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Tina Turner",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Kurt Cobain",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Chester Bennington",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Avicii",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Tupac Shakur",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "The Notorious B.I.G.",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Ozzy Osbourne",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Bono",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Sting",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Mick Jagger",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Paul McCartney",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "John Lennon",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "George Michael",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Andrea Bocelli",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Celine Dion",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Enrique Iglesias",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Pitbull",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Ricky Martin",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Chris Brown",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Usher",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "50 Cent",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Lil Wayne",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Travis Scott",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Doja Cat",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Lana Del Rey",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Olivia Rodrigo",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Rosalía",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Karol G",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Anitta",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "J Balvin",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Daddy Yankee",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Luis Fonsi",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Agnieszka Chylińska",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Edyta Górniak",
      "forbidden": [
        "koncert",
        "piosenka",
        "mikrofon"
      ]
    },
    {
      "word": "Kora",
      "forbidden": [
        "scena",
        "trasa",
        "wokal"
      ]
    },
    {
      "word": "Zbigniew Wodecki",
      "forbidden": [
        "refren",
        "hit",
        "festiwal"
      ]
    },
    {
      "word": "Czesław Niemen",
      "forbidden": [
        "teledysk",
        "płyta",
        "album"
      ]
    },
    {
      "word": "Leonardo DiCaprio",
      "forbidden": [
        "Titanic",
        "Oscar",
        "Wilk z Wall Street"
      ]
    },
    {
      "word": "Brad Pitt",
      "forbidden": [
        "Fight Club",
        "Angelina",
        "Ocean’s Eleven"
      ]
    },
    {
      "word": "Angelina Jolie",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Tom Cruise",
      "forbidden": [
        "Mission Impossible",
        "Scientologia",
        "kaskader"
      ]
    },
    {
      "word": "Johnny Depp",
      "forbidden": [
        "Jack Sparrow",
        "Piraci",
        "Amber Heard"
      ]
    },
    {
      "word": "Keanu Reeves",
      "forbidden": [
        "Matrix",
        "John Wick",
        "Neo"
      ]
    },
    {
      "word": "Dwayne Johnson",
      "forbidden": [
        "The Rock",
        "WWE",
        "zapaśnik"
      ]
    },
    {
      "word": "Ryan Reynolds",
      "forbidden": [
        "Deadpool",
        "Blake Lively",
        "Mint Mobile"
      ]
    },
    {
      "word": "Ryan Gosling",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Margot Robbie",
      "forbidden": [
        "Barbie",
        "Harley Quinn",
        "Australia"
      ]
    },
    {
      "word": "Scarlett Johansson",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Zendaya",
      "forbidden": [
        "Euphoria",
        "MJ",
        "Tom Holland"
      ]
    },
    {
      "word": "Timothée Chalamet",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Tom Holland",
      "forbidden": [
        "Spider-Man",
        "MJ",
        "Londyn"
      ]
    },
    {
      "word": "Robert Downey Jr.",
      "forbidden": [
        "Iron Man",
        "Marvel",
        "Tony Stark"
      ]
    },
    {
      "word": "Chris Hemsworth",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Chris Evans",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Benedict Cumberbatch",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Joaquin Phoenix",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Meryl Streep",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Jennifer Aniston",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Jennifer Lawrence",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Emma Stone",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Anne Hathaway",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Natalie Portman",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Julia Roberts",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "George Clooney",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Will Smith",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Morgan Freeman",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Samuel L. Jackson",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Jackie Chan",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Michelle Yeoh",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Arnold Schwarzenegger",
      "forbidden": [
        "Terminator",
        "Kalifornia",
        "kulturystyka"
      ]
    },
    {
      "word": "Sylvester Stallone",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Jim Carrey",
      "forbidden": [
        "Maska",
        "Ace Ventura",
        "Grinch"
      ]
    },
    {
      "word": "Adam Sandler",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Rowan Atkinson",
      "forbidden": [
        "Jaś Fasola",
        "Blackadder",
        "Mr Bean"
      ]
    },
    {
      "word": "Jason Statham",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Jason Momoa",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Gal Gadot",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Pedro Pascal",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Cillian Murphy",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Florence Pugh",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Anya Taylor-Joy",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Jenna Ortega",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Millie Bobby Brown",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Daniel Radcliffe",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Emma Watson",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Rupert Grint",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Hugh Jackman",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Harrison Ford",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Denzel Washington",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Al Pacino",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Robert De Niro",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Christian Bale",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Heath Ledger",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Robin Williams",
      "forbidden": [
        "film",
        "kamera",
        "reżyser"
      ]
    },
    {
      "word": "Bruce Willis",
      "forbidden": [
        "rola",
        "aktor",
        "scenariusz"
      ]
    },
    {
      "word": "Clint Eastwood",
      "forbidden": [
        "premiera",
        "Oscar",
        "Hollywood"
      ]
    },
    {
      "word": "Nicole Kidman",
      "forbidden": [
        "serial",
        "ekran",
        "plan"
      ]
    },
    {
      "word": "Shrek",
      "forbidden": [
        "bagno",
        "cebula",
        "Osioł"
      ]
    },
    {
      "word": "Osioł",
      "forbidden": [
        "ogre",
        "osioł",
        "Zasiedmiogórogód"
      ]
    },
    {
      "word": "Fiona",
      "forbidden": [
        "bagno",
        "baśń",
        "cebula"
      ]
    },
    {
      "word": "Kot w Butach",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Lord Farquaad",
      "forbidden": [
        "bagno",
        "baśń",
        "cebula"
      ]
    },
    {
      "word": "Smoczyca",
      "forbidden": [
        "ogre",
        "osioł",
        "Zasiedmiogórogód"
      ]
    },
    {
      "word": "Czkawka",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Szczerbatek",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Astrid",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Olaf",
      "forbidden": [
        "bałwan",
        "królowa",
        "śnieg"
      ]
    },
    {
      "word": "Elsa",
      "forbidden": [
        "lód",
        "Arendelle",
        "Disney"
      ]
    },
    {
      "word": "Anna",
      "forbidden": [
        "bałwan",
        "królowa",
        "śnieg"
      ]
    },
    {
      "word": "Kristoff",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Sven",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Myszka Miki",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Minnie Mouse",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Kaczor Donald",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Goofy",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Simba",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Nala",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Skaza",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Timon",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Pumba",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Ariel",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Urszula",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Kubuś Puchatek",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Tygrysek",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Prosiaczek",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Król Julian",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Marty",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Alex",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Melman",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Gloria",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Po",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Mistrz Shifu",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Tygrysica",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Gru",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Lucy Wilde",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Minionek Kevin",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Minionek Stuart",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Minionek Bob",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Megamind",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Ralph Demolka",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Vanellope",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Buzz Astral",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Chudy",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Jessie",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Nemo",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Dory",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Marlin",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Remy",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Wall-E",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "EVE",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Mike Wazowski",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Sulley",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Boo",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Kopciuszek",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Bella",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Bestia",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Dzwoneczek",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Piotruś Pan",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Dumbo",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Mulan",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Herkules",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Hades",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Maui",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Moana",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Vaiana",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Mirabel Madrigal",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Bruno Madrigal",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Stitch",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Lilo",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Pocahontas",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Pszczółka Maja",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Reksio",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Bolek",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Lolek",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Miś Uszatek",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Gumisie",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Smerfetka",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Papa Smerf",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Gargamel",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Asteriks",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Obeliks",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Lucky Luke",
      "forbidden": [
        "Moc",
        "miecz świetlny",
        "Sith"
      ]
    },
    {
      "word": "Garfield",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Scooby-Doo",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Shaggy",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Fred Flintstone",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Wilma Flintstone",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Homer Simpson",
      "forbidden": [
        "Springfield",
        "Donut",
        "rodzina"
      ]
    },
    {
      "word": "Marge Simpson",
      "forbidden": [
        "Moe",
        "telewizja",
        "żółty"
      ]
    },
    {
      "word": "Bart Simpson",
      "forbidden": [
        "Springfield",
        "Donut",
        "rodzina"
      ]
    },
    {
      "word": "Lisa Simpson",
      "forbidden": [
        "Moe",
        "telewizja",
        "żółty"
      ]
    },
    {
      "word": "Stewie Griffin",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Peter Griffin",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Brian Griffin",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Spider-Man",
      "forbidden": [
        "pajęczyna",
        "Peter Parker",
        "Marvel"
      ]
    },
    {
      "word": "Peter Parker",
      "forbidden": [
        "pajęczyna",
        "maska",
        "superbohater"
      ]
    },
    {
      "word": "Miles Morales",
      "forbidden": [
        "Marvel",
        "symbiont",
        "Nowy Jork"
      ]
    },
    {
      "word": "Mary Jane Watson",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Gwen Stacy",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Venom",
      "forbidden": [
        "pajęczyna",
        "maska",
        "superbohater"
      ]
    },
    {
      "word": "Carnage",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Green Goblin",
      "forbidden": [
        "pajęczyna",
        "maska",
        "superbohater"
      ]
    },
    {
      "word": "Doctor Octopus",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Iron Man",
      "forbidden": [
        "różdżka",
        "Hogwart",
        "Quidditch"
      ]
    },
    {
      "word": "Tony Stark",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Captain America",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Steve Rogers",
      "forbidden": [
        "crafting",
        "sześcian",
        "kopanie"
      ]
    },
    {
      "word": "Thor",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Loki",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Hulk",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Bruce Banner",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Black Widow",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Natasha Romanoff",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Hawkeye",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Clint Barton",
      "forbidden": [
        "Moe",
        "telewizja",
        "żółty"
      ]
    },
    {
      "word": "Black Panther",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "T’Challa",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Doctor Strange",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Wanda Maximoff",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Vision",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Thanos",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Deadpool",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Wolverine",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Logan",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Professor X",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Magneto",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Storm",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Mystique",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Batman",
      "forbidden": [
        "maska",
        "Arkham",
        "nietoperz"
      ]
    },
    {
      "word": "Bruce Wayne",
      "forbidden": [
        "Gotham",
        "DC",
        "komisarz Gordon"
      ]
    },
    {
      "word": "Joker",
      "forbidden": [
        "Gotham",
        "Batman",
        "klaun"
      ]
    },
    {
      "word": "Harley Quinn",
      "forbidden": [
        "Gotham",
        "DC",
        "komisarz Gordon"
      ]
    },
    {
      "word": "Catwoman",
      "forbidden": [
        "maska",
        "Arkham",
        "nietoperz"
      ]
    },
    {
      "word": "Superman",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Clark Kent",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Lois Lane",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Wonder Woman",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Aquaman",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Flash",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Green Lantern",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Lex Luthor",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "The Riddler",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Penguin",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Bane",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Robin",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Nightwing",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Daredevil",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Punisher",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Blade",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Hellboy",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Spawn",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Tintin",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Kapitan Żbik",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Harry Potter",
      "forbidden": [
        "Hogwart",
        "różdżka",
        "Quidditch"
      ]
    },
    {
      "word": "Hermiona Granger",
      "forbidden": [
        "czarodziej",
        "zaklęcie",
        "magia"
      ]
    },
    {
      "word": "Ron Weasley",
      "forbidden": [
        "różdżka",
        "Hogwart",
        "Quidditch"
      ]
    },
    {
      "word": "Albus Dumbledore",
      "forbidden": [
        "czarodziej",
        "zaklęcie",
        "magia"
      ]
    },
    {
      "word": "Lord Voldemort",
      "forbidden": [
        "różdżka",
        "Hogwart",
        "Quidditch"
      ]
    },
    {
      "word": "Severus Snape",
      "forbidden": [
        "czarodziej",
        "zaklęcie",
        "magia"
      ]
    },
    {
      "word": "Draco Malfoy",
      "forbidden": [
        "różdżka",
        "Hogwart",
        "Quidditch"
      ]
    },
    {
      "word": "Rubeus Hagrid",
      "forbidden": [
        "czarodziej",
        "zaklęcie",
        "magia"
      ]
    },
    {
      "word": "Siriusz Black",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Luna Lovegood",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Gandalf",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Frodo Baggins",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Samwise Gamgee",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Aragorn",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Legolas",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Gimli",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Sauron",
      "forbidden": [
        "różdżka",
        "Hogwart",
        "Quidditch"
      ]
    },
    {
      "word": "Gollum",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Galadriela",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Bilbo Baggins",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Geralt z Rivii",
      "forbidden": [
        "Wiedźmin",
        "srebrny miecz",
        "potwory"
      ]
    },
    {
      "word": "Yennefer",
      "forbidden": [
        "srebrny miecz",
        "mutant",
        "potwór"
      ]
    },
    {
      "word": "Ciri",
      "forbidden": [
        "Wiedźmin",
        "eliksir",
        "Kontynent"
      ]
    },
    {
      "word": "Jaskier",
      "forbidden": [
        "srebrny miecz",
        "mutant",
        "potwór"
      ]
    },
    {
      "word": "Vesemir",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Triss Merigold",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Darth Vader",
      "forbidden": [
        "Moc",
        "Jedi",
        "Gwiazda Śmierci"
      ]
    },
    {
      "word": "Luke Skywalker",
      "forbidden": [
        "galaktyka",
        "Tatooine",
        "Jedi"
      ]
    },
    {
      "word": "Leia Organa",
      "forbidden": [
        "Moc",
        "miecz świetlny",
        "Sith"
      ]
    },
    {
      "word": "Han Solo",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Chewbacca",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Yoda",
      "forbidden": [
        "galaktyka",
        "Tatooine",
        "Jedi"
      ]
    },
    {
      "word": "Obi-Wan Kenobi",
      "forbidden": [
        "Moc",
        "miecz świetlny",
        "Sith"
      ]
    },
    {
      "word": "Anakin Skywalker",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Rey",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Kylo Ren",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "Grogu",
      "forbidden": [
        "Moc",
        "miecz świetlny",
        "Sith"
      ]
    },
    {
      "word": "Mandalorianin",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Indiana Jones",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Lara Croft",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    },
    {
      "word": "James Bond",
      "forbidden": [
        "bohater",
        "film",
        "przygoda"
      ]
    },
    {
      "word": "Ethan Hunt",
      "forbidden": [
        "serial",
        "świat",
        "ekran"
      ]
    },
    {
      "word": "Jack Sparrow",
      "forbidden": [
        "maska",
        "fabuła",
        "gra"
      ]
    },
    {
      "word": "Elizabeth Swann",
      "forbidden": [
        "komiks",
        "historia",
        "postać"
      ]
    }
  ],
  "spy": [
    {
      "location": "Lotnisko",
      "question": "Co można tam najczęściej usłyszeć?"
    },
    {
      "location": "Szpital",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach?"
    },
    {
      "location": "Apteka",
      "question": "Czy można tam spotkać dzieci?"
    },
    {
      "location": "Szkoła",
      "question": "Czy bywają tam zwierzęta?"
    },
    {
      "location": "Przedszkole",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem?"
    },
    {
      "location": "Uniwersytet",
      "question": "Czy chciałbyś spędzić tam cały dzień?"
    },
    {
      "location": "Biblioteka",
      "question": "Co może być tam najbardziej irytujące?"
    },
    {
      "location": "Kino",
      "question": "Czy trzeba tam czekać w kolejce?"
    },
    {
      "location": "Teatr",
      "question": "Czy wypada tam jeść?"
    },
    {
      "location": "Opera",
      "question": "Czy można tam zasnąć?"
    },
    {
      "location": "Muzeum",
      "question": "Jakie zapachy mogą się tam pojawić?"
    },
    {
      "location": "Galeria",
      "question": "Czy zabrałbyś tam telefon?"
    },
    {
      "location": "Restauracja",
      "question": "Czy można tam być głośno?"
    },
    {
      "location": "Pizzeria",
      "question": "Czy to dobre miejsce na randkę?"
    },
    {
      "location": "Kawiarnia",
      "question": "Czy można tam spotkać obcych ludzi?"
    },
    {
      "location": "Bar",
      "question": "Czy trzeba mieć tam specjalny strój?"
    },
    {
      "location": "Pub",
      "question": "Co byłoby tam największym zaskoczeniem?"
    },
    {
      "location": "Kasyno",
      "question": "Czy można tam wejść z jedzeniem?"
    },
    {
      "location": "Hotel",
      "question": "Czy chciałbyś tam pracować?"
    },
    {
      "location": "Hostel",
      "question": "Czy łatwo się tam zgubić?"
    },
    {
      "location": "Motel",
      "question": "Czy można tam robić zdjęcia?"
    },
    {
      "location": "Więzienie",
      "question": "Czy przydałaby się tam gotówka?"
    },
    {
      "location": "Komisariat",
      "question": "Czy można tam spotkać celebrytę?"
    },
    {
      "location": "Sąd",
      "question": "Co byłoby tam nie na miejscu?"
    },
    {
      "location": "Urząd",
      "question": "Czy to miejsce kojarzy się bardziej z dniem czy nocą?"
    },
    {
      "location": "Kościół",
      "question": "Czy można tam poznać kogoś nowego?"
    },
    {
      "location": "Cmentarz",
      "question": "Czy zabrałbyś tam babcię?"
    },
    {
      "location": "Stadion",
      "question": "Czy można tam się ubrudzić?"
    },
    {
      "location": "Siłownia",
      "question": "Czy wypada tam rozmawiać przez telefon?"
    },
    {
      "location": "Basen",
      "question": "Czy można tam coś zepsuć?"
    },
    {
      "location": "Plaża",
      "question": "Czy trzeba tam zachowywać ciszę?"
    },
    {
      "location": "Sauna",
      "question": "Co mogłoby cię tam rozśmieszyć?"
    },
    {
      "location": "Spa",
      "question": "Czy można tam spotkać kogoś po alkoholu?"
    },
    {
      "location": "Salon",
      "question": "Czy nadaje się na imprezę?"
    },
    {
      "location": "Fryzjer",
      "question": "Czy chciałbyś tam wrócić?"
    },
    {
      "location": "Barber",
      "question": "Czy można tam coś wygrać?"
    },
    {
      "location": "Warsztat",
      "question": "Czy można tam płakać bez zwracania uwagi?"
    },
    {
      "location": "Garaż",
      "question": "Czy to miejsce jest raczej drogie?"
    },
    {
      "location": "Myjnia",
      "question": "Czy można tam spotkać pracowników w uniformach?"
    },
    {
      "location": "Stacja",
      "question": "Co zrobiłbyś tam jako pierwsze?"
    },
    {
      "location": "Dworzec",
      "question": "Co można tam najczęściej usłyszeć z przyjaciółmi?"
    },
    {
      "location": "Metro",
      "question": "Co można tam najczęściej usłyszeć samemu?"
    },
    {
      "location": "Tramwaj",
      "question": "Co można tam najczęściej usłyszeć w środku nocy?"
    },
    {
      "location": "Autobus",
      "question": "Co można tam najczęściej usłyszeć podczas wakacji?"
    },
    {
      "location": "Pociąg",
      "question": "Co można tam najczęściej usłyszeć w poniedziałek rano?"
    },
    {
      "location": "Prom",
      "question": "Co można tam najczęściej usłyszeć na pierwszej wizycie?"
    },
    {
      "location": "Statek",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach z przyjaciółmi?"
    },
    {
      "location": "Samolot",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach samemu?"
    },
    {
      "location": "Port",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach w środku nocy?"
    },
    {
      "location": "Marina",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach podczas wakacji?"
    },
    {
      "location": "Farma",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach w poniedziałek rano?"
    },
    {
      "location": "Stodoła",
      "question": "Czy poszedłbyś tam w eleganckich ubraniach na pierwszej wizycie?"
    },
    {
      "location": "Obora",
      "question": "Czy można tam spotkać dzieci z przyjaciółmi?"
    },
    {
      "location": "Stajnia",
      "question": "Czy można tam spotkać dzieci samemu?"
    },
    {
      "location": "Zoo",
      "question": "Czy można tam spotkać dzieci w środku nocy?"
    },
    {
      "location": "Akwarium",
      "question": "Czy można tam spotkać dzieci podczas wakacji?"
    },
    {
      "location": "Oceanarium",
      "question": "Czy można tam spotkać dzieci w poniedziałek rano?"
    },
    {
      "location": "Cyrk",
      "question": "Czy można tam spotkać dzieci na pierwszej wizycie?"
    },
    {
      "location": "Lunapark",
      "question": "Czy bywają tam zwierzęta z przyjaciółmi?"
    },
    {
      "location": "Wesołe miasteczko",
      "question": "Czy bywają tam zwierzęta samemu?"
    },
    {
      "location": "Park",
      "question": "Czy bywają tam zwierzęta w środku nocy?"
    },
    {
      "location": "Las",
      "question": "Czy bywają tam zwierzęta podczas wakacji?"
    },
    {
      "location": "Ogród",
      "question": "Czy bywają tam zwierzęta w poniedziałek rano?"
    },
    {
      "location": "Działka",
      "question": "Czy bywają tam zwierzęta na pierwszej wizycie?"
    },
    {
      "location": "Domek letniskowy",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem z przyjaciółmi?"
    },
    {
      "location": "Schronisko",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem samemu?"
    },
    {
      "location": "Schron",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem w środku nocy?"
    },
    {
      "location": "Jaskinia",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem podczas wakacji?"
    },
    {
      "location": "Kopalnia",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem w poniedziałek rano?"
    },
    {
      "location": "Huta",
      "question": "Jakie dwie rzeczy kojarzą ci się z tym miejscem na pierwszej wizycie?"
    },
    {
      "location": "Fabryka",
      "question": "Czy chciałbyś spędzić tam cały dzień z przyjaciółmi?"
    },
    {
      "location": "Magazyn",
      "question": "Czy chciałbyś spędzić tam cały dzień samemu?"
    },
    {
      "location": "Hala",
      "question": "Czy chciałbyś spędzić tam cały dzień w środku nocy?"
    },
    {
      "location": "Biuro",
      "question": "Czy chciałbyś spędzić tam cały dzień podczas wakacji?"
    },
    {
      "location": "Open space",
      "question": "Czy chciałbyś spędzić tam cały dzień w poniedziałek rano?"
    },
    {
      "location": "Studio",
      "question": "Czy chciałbyś spędzić tam cały dzień na pierwszej wizycie?"
    },
    {
      "location": "Serwerownia",
      "question": "Co może być tam najbardziej irytujące z przyjaciółmi?"
    },
    {
      "location": "Laboratorium",
      "question": "Co może być tam najbardziej irytujące samemu?"
    },
    {
      "location": "Piekarnia",
      "question": "Co może być tam najbardziej irytujące w środku nocy?"
    },
    {
      "location": "Cukiernia",
      "question": "Co może być tam najbardziej irytujące podczas wakacji?"
    },
    {
      "location": "Sklep",
      "question": "Co może być tam najbardziej irytujące w poniedziałek rano?"
    },
    {
      "location": "Market",
      "question": "Co może być tam najbardziej irytujące na pierwszej wizycie?"
    },
    {
      "location": "Bazar",
      "question": "Czy trzeba tam czekać w kolejce z przyjaciółmi?"
    },
    {
      "location": "Targowisko",
      "question": "Czy trzeba tam czekać w kolejce samemu?"
    },
    {
      "location": "Księgarnia",
      "question": "Czy trzeba tam czekać w kolejce w środku nocy?"
    },
    {
      "location": "Drogeria",
      "question": "Czy trzeba tam czekać w kolejce podczas wakacji?"
    },
    {
      "location": "Kwiaciarnia",
      "question": "Czy trzeba tam czekać w kolejce w poniedziałek rano?"
    },
    {
      "location": "Lombard",
      "question": "Czy trzeba tam czekać w kolejce na pierwszej wizycie?"
    },
    {
      "location": "Bank",
      "question": "Czy wypada tam jeść z przyjaciółmi?"
    },
    {
      "location": "Kantor",
      "question": "Czy wypada tam jeść samemu?"
    },
    {
      "location": "Poczta",
      "question": "Czy wypada tam jeść w środku nocy?"
    },
    {
      "location": "Sortownia",
      "question": "Czy wypada tam jeść podczas wakacji?"
    },
    {
      "location": "Pralnia",
      "question": "Czy wypada tam jeść w poniedziałek rano?"
    },
    {
      "location": "Szatnia",
      "question": "Czy wypada tam jeść na pierwszej wizycie?"
    },
    {
      "location": "Toaleta",
      "question": "Czy można tam zasnąć z przyjaciółmi?"
    },
    {
      "location": "Łazienka",
      "question": "Czy można tam zasnąć samemu?"
    },
    {
      "location": "Kuchnia",
      "question": "Czy można tam zasnąć w środku nocy?"
    },
    {
      "location": "Piwnica",
      "question": "Czy można tam zasnąć podczas wakacji?"
    },
    {
      "location": "Strych",
      "question": "Czy można tam zasnąć w poniedziałek rano?"
    },
    {
      "location": "Balkon",
      "question": "Czy można tam zasnąć na pierwszej wizycie?"
    },
    {
      "location": "Taras",
      "question": "Jakie zapachy mogą się tam pojawić z przyjaciółmi?"
    },
    {
      "location": "Winda",
      "question": "Jakie zapachy mogą się tam pojawić samemu?"
    },
    {
      "location": "Klatka schodowa",
      "question": "Jakie zapachy mogą się tam pojawić w środku nocy?"
    },
    {
      "location": "Poczekalnia",
      "question": "Jakie zapachy mogą się tam pojawić podczas wakacji?"
    },
    {
      "location": "Recepcja",
      "question": "Jakie zapachy mogą się tam pojawić w poniedziałek rano?"
    },
    {
      "location": "Sala weselna",
      "question": "Jakie zapachy mogą się tam pojawić na pierwszej wizycie?"
    },
    {
      "location": "Klub",
      "question": "Czy zabrałbyś tam telefon z przyjaciółmi?"
    },
    {
      "location": "Dyskoteka",
      "question": "Czy zabrałbyś tam telefon samemu?"
    },
    {
      "location": "Plaża nudystów",
      "question": "Czy zabrałbyś tam telefon w środku nocy?"
    },
    {
      "location": "Camping",
      "question": "Czy zabrałbyś tam telefon podczas wakacji?"
    },
    {
      "location": "Pole namiotowe",
      "question": "Czy zabrałbyś tam telefon w poniedziałek rano?"
    },
    {
      "location": "Ranczo",
      "question": "Czy zabrałbyś tam telefon na pierwszej wizycie?"
    },
    {
      "location": "Stacja benzynowa",
      "question": "Czy można tam być głośno z przyjaciółmi?"
    },
    {
      "location": "Parking",
      "question": "Czy można tam być głośno samemu?"
    },
    {
      "location": "Myjnia samochodowa",
      "question": "Czy można tam być głośno w środku nocy?"
    },
    {
      "location": "Salon gier",
      "question": "Czy można tam być głośno podczas wakacji?"
    },
    {
      "location": "Kręgielnia",
      "question": "Czy można tam być głośno w poniedziałek rano?"
    },
    {
      "location": "Bilard",
      "question": "Czy można tam być głośno na pierwszej wizycie?"
    },
    {
      "location": "Escape room",
      "question": "Czy to dobre miejsce na randkę z przyjaciółmi?"
    },
    {
      "location": "Planetarium",
      "question": "Czy to dobre miejsce na randkę samemu?"
    }
  ],
  "spyQuestions": [
    "Co można tam najczęściej usłyszeć?",
    "Czy poszedłbyś tam w eleganckich ubraniach?",
    "Czy można tam spotkać dzieci?",
    "Czy bywają tam zwierzęta?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem?",
    "Czy chciałbyś spędzić tam cały dzień?",
    "Co może być tam najbardziej irytujące?",
    "Czy trzeba tam czekać w kolejce?",
    "Czy wypada tam jeść?",
    "Czy można tam zasnąć?",
    "Jakie zapachy mogą się tam pojawić?",
    "Czy zabrałbyś tam telefon?",
    "Czy można tam być głośno?",
    "Czy to dobre miejsce na randkę?",
    "Czy można tam spotkać obcych ludzi?",
    "Czy trzeba mieć tam specjalny strój?",
    "Co byłoby tam największym zaskoczeniem?",
    "Czy można tam wejść z jedzeniem?",
    "Czy chciałbyś tam pracować?",
    "Czy łatwo się tam zgubić?",
    "Czy można tam robić zdjęcia?",
    "Czy przydałaby się tam gotówka?",
    "Czy można tam spotkać celebrytę?",
    "Co byłoby tam nie na miejscu?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą?",
    "Czy można tam poznać kogoś nowego?",
    "Czy zabrałbyś tam babcię?",
    "Czy można tam się ubrudzić?",
    "Czy wypada tam rozmawiać przez telefon?",
    "Czy można tam coś zepsuć?",
    "Czy trzeba tam zachowywać ciszę?",
    "Co mogłoby cię tam rozśmieszyć?",
    "Czy można tam spotkać kogoś po alkoholu?",
    "Czy nadaje się na imprezę?",
    "Czy chciałbyś tam wrócić?",
    "Czy można tam coś wygrać?",
    "Czy można tam płakać bez zwracania uwagi?",
    "Czy to miejsce jest raczej drogie?",
    "Czy można tam spotkać pracowników w uniformach?",
    "Co zrobiłbyś tam jako pierwsze?",
    "Co można tam najczęściej usłyszeć z przyjaciółmi?",
    "Co można tam najczęściej usłyszeć samemu?",
    "Co można tam najczęściej usłyszeć w środku nocy?",
    "Co można tam najczęściej usłyszeć podczas wakacji?",
    "Co można tam najczęściej usłyszeć w poniedziałek rano?",
    "Co można tam najczęściej usłyszeć na pierwszej wizycie?",
    "Czy poszedłbyś tam w eleganckich ubraniach z przyjaciółmi?",
    "Czy poszedłbyś tam w eleganckich ubraniach samemu?",
    "Czy poszedłbyś tam w eleganckich ubraniach w środku nocy?",
    "Czy poszedłbyś tam w eleganckich ubraniach podczas wakacji?",
    "Czy poszedłbyś tam w eleganckich ubraniach w poniedziałek rano?",
    "Czy poszedłbyś tam w eleganckich ubraniach na pierwszej wizycie?",
    "Czy można tam spotkać dzieci z przyjaciółmi?",
    "Czy można tam spotkać dzieci samemu?",
    "Czy można tam spotkać dzieci w środku nocy?",
    "Czy można tam spotkać dzieci podczas wakacji?",
    "Czy można tam spotkać dzieci w poniedziałek rano?",
    "Czy można tam spotkać dzieci na pierwszej wizycie?",
    "Czy bywają tam zwierzęta z przyjaciółmi?",
    "Czy bywają tam zwierzęta samemu?",
    "Czy bywają tam zwierzęta w środku nocy?",
    "Czy bywają tam zwierzęta podczas wakacji?",
    "Czy bywają tam zwierzęta w poniedziałek rano?",
    "Czy bywają tam zwierzęta na pierwszej wizycie?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem z przyjaciółmi?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem samemu?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem w środku nocy?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem podczas wakacji?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem w poniedziałek rano?",
    "Jakie dwie rzeczy kojarzą ci się z tym miejscem na pierwszej wizycie?",
    "Czy chciałbyś spędzić tam cały dzień z przyjaciółmi?",
    "Czy chciałbyś spędzić tam cały dzień samemu?",
    "Czy chciałbyś spędzić tam cały dzień w środku nocy?",
    "Czy chciałbyś spędzić tam cały dzień podczas wakacji?",
    "Czy chciałbyś spędzić tam cały dzień w poniedziałek rano?",
    "Czy chciałbyś spędzić tam cały dzień na pierwszej wizycie?",
    "Co może być tam najbardziej irytujące z przyjaciółmi?",
    "Co może być tam najbardziej irytujące samemu?",
    "Co może być tam najbardziej irytujące w środku nocy?",
    "Co może być tam najbardziej irytujące podczas wakacji?",
    "Co może być tam najbardziej irytujące w poniedziałek rano?",
    "Co może być tam najbardziej irytujące na pierwszej wizycie?",
    "Czy trzeba tam czekać w kolejce z przyjaciółmi?",
    "Czy trzeba tam czekać w kolejce samemu?",
    "Czy trzeba tam czekać w kolejce w środku nocy?",
    "Czy trzeba tam czekać w kolejce podczas wakacji?",
    "Czy trzeba tam czekać w kolejce w poniedziałek rano?",
    "Czy trzeba tam czekać w kolejce na pierwszej wizycie?",
    "Czy wypada tam jeść z przyjaciółmi?",
    "Czy wypada tam jeść samemu?",
    "Czy wypada tam jeść w środku nocy?",
    "Czy wypada tam jeść podczas wakacji?",
    "Czy wypada tam jeść w poniedziałek rano?",
    "Czy wypada tam jeść na pierwszej wizycie?",
    "Czy można tam zasnąć z przyjaciółmi?",
    "Czy można tam zasnąć samemu?",
    "Czy można tam zasnąć w środku nocy?",
    "Czy można tam zasnąć podczas wakacji?",
    "Czy można tam zasnąć w poniedziałek rano?",
    "Czy można tam zasnąć na pierwszej wizycie?",
    "Jakie zapachy mogą się tam pojawić z przyjaciółmi?",
    "Jakie zapachy mogą się tam pojawić samemu?",
    "Jakie zapachy mogą się tam pojawić w środku nocy?",
    "Jakie zapachy mogą się tam pojawić podczas wakacji?",
    "Jakie zapachy mogą się tam pojawić w poniedziałek rano?",
    "Jakie zapachy mogą się tam pojawić na pierwszej wizycie?",
    "Czy zabrałbyś tam telefon z przyjaciółmi?",
    "Czy zabrałbyś tam telefon samemu?",
    "Czy zabrałbyś tam telefon w środku nocy?",
    "Czy zabrałbyś tam telefon podczas wakacji?",
    "Czy zabrałbyś tam telefon w poniedziałek rano?",
    "Czy zabrałbyś tam telefon na pierwszej wizycie?",
    "Czy można tam być głośno z przyjaciółmi?",
    "Czy można tam być głośno samemu?",
    "Czy można tam być głośno w środku nocy?",
    "Czy można tam być głośno podczas wakacji?",
    "Czy można tam być głośno w poniedziałek rano?",
    "Czy można tam być głośno na pierwszej wizycie?",
    "Czy to dobre miejsce na randkę z przyjaciółmi?",
    "Czy to dobre miejsce na randkę samemu?",
    "Czy to dobre miejsce na randkę w środku nocy?",
    "Czy to dobre miejsce na randkę podczas wakacji?",
    "Czy to dobre miejsce na randkę w poniedziałek rano?",
    "Czy to dobre miejsce na randkę na pierwszej wizycie?",
    "Czy można tam spotkać obcych ludzi z przyjaciółmi?",
    "Czy można tam spotkać obcych ludzi samemu?",
    "Czy można tam spotkać obcych ludzi w środku nocy?",
    "Czy można tam spotkać obcych ludzi podczas wakacji?",
    "Czy można tam spotkać obcych ludzi w poniedziałek rano?",
    "Czy można tam spotkać obcych ludzi na pierwszej wizycie?",
    "Czy trzeba mieć tam specjalny strój z przyjaciółmi?",
    "Czy trzeba mieć tam specjalny strój samemu?",
    "Czy trzeba mieć tam specjalny strój w środku nocy?",
    "Czy trzeba mieć tam specjalny strój podczas wakacji?",
    "Czy trzeba mieć tam specjalny strój w poniedziałek rano?",
    "Czy trzeba mieć tam specjalny strój na pierwszej wizycie?",
    "Co byłoby tam największym zaskoczeniem z przyjaciółmi?",
    "Co byłoby tam największym zaskoczeniem samemu?",
    "Co byłoby tam największym zaskoczeniem w środku nocy?",
    "Co byłoby tam największym zaskoczeniem podczas wakacji?",
    "Co byłoby tam największym zaskoczeniem w poniedziałek rano?",
    "Co byłoby tam największym zaskoczeniem na pierwszej wizycie?",
    "Czy można tam wejść z jedzeniem z przyjaciółmi?",
    "Czy można tam wejść z jedzeniem samemu?",
    "Czy można tam wejść z jedzeniem w środku nocy?",
    "Czy można tam wejść z jedzeniem podczas wakacji?",
    "Czy można tam wejść z jedzeniem w poniedziałek rano?",
    "Czy można tam wejść z jedzeniem na pierwszej wizycie?",
    "Czy chciałbyś tam pracować z przyjaciółmi?",
    "Czy chciałbyś tam pracować samemu?",
    "Czy chciałbyś tam pracować w środku nocy?",
    "Czy chciałbyś tam pracować podczas wakacji?",
    "Czy chciałbyś tam pracować w poniedziałek rano?",
    "Czy chciałbyś tam pracować na pierwszej wizycie?",
    "Czy łatwo się tam zgubić z przyjaciółmi?",
    "Czy łatwo się tam zgubić samemu?",
    "Czy łatwo się tam zgubić w środku nocy?",
    "Czy łatwo się tam zgubić podczas wakacji?",
    "Czy łatwo się tam zgubić w poniedziałek rano?",
    "Czy łatwo się tam zgubić na pierwszej wizycie?",
    "Czy można tam robić zdjęcia z przyjaciółmi?",
    "Czy można tam robić zdjęcia samemu?",
    "Czy można tam robić zdjęcia w środku nocy?",
    "Czy można tam robić zdjęcia podczas wakacji?",
    "Czy można tam robić zdjęcia w poniedziałek rano?",
    "Czy można tam robić zdjęcia na pierwszej wizycie?",
    "Czy przydałaby się tam gotówka z przyjaciółmi?",
    "Czy przydałaby się tam gotówka samemu?",
    "Czy przydałaby się tam gotówka w środku nocy?",
    "Czy przydałaby się tam gotówka podczas wakacji?",
    "Czy przydałaby się tam gotówka w poniedziałek rano?",
    "Czy przydałaby się tam gotówka na pierwszej wizycie?",
    "Czy można tam spotkać celebrytę z przyjaciółmi?",
    "Czy można tam spotkać celebrytę samemu?",
    "Czy można tam spotkać celebrytę w środku nocy?",
    "Czy można tam spotkać celebrytę podczas wakacji?",
    "Czy można tam spotkać celebrytę w poniedziałek rano?",
    "Czy można tam spotkać celebrytę na pierwszej wizycie?",
    "Co byłoby tam nie na miejscu z przyjaciółmi?",
    "Co byłoby tam nie na miejscu samemu?",
    "Co byłoby tam nie na miejscu w środku nocy?",
    "Co byłoby tam nie na miejscu podczas wakacji?",
    "Co byłoby tam nie na miejscu w poniedziałek rano?",
    "Co byłoby tam nie na miejscu na pierwszej wizycie?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą z przyjaciółmi?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą samemu?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą w środku nocy?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą podczas wakacji?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą w poniedziałek rano?",
    "Czy to miejsce kojarzy się bardziej z dniem czy nocą na pierwszej wizycie?",
    "Czy można tam poznać kogoś nowego z przyjaciółmi?",
    "Czy można tam poznać kogoś nowego samemu?",
    "Czy można tam poznać kogoś nowego w środku nocy?",
    "Czy można tam poznać kogoś nowego podczas wakacji?",
    "Czy można tam poznać kogoś nowego w poniedziałek rano?",
    "Czy można tam poznać kogoś nowego na pierwszej wizycie?",
    "Czy zabrałbyś tam babcię z przyjaciółmi?",
    "Czy zabrałbyś tam babcię samemu?",
    "Czy zabrałbyś tam babcię w środku nocy?",
    "Czy zabrałbyś tam babcię podczas wakacji?"
  ],
  "gra_na_p": [
    {
      "word": "Pociąg"
    },
    {
      "word": "Parasol"
    },
    {
      "word": "Pies"
    },
    {
      "word": "Pustynia"
    },
    {
      "word": "Pralka"
    },
    {
      "word": "Piramida"
    },
    {
      "word": "Pióro"
    },
    {
      "word": "Puchar"
    },
    {
      "word": "Pająk"
    },
    {
      "word": "Patelnia"
    },
    {
      "word": "Pomidor"
    },
    {
      "word": "Poduszka"
    },
    {
      "word": "Telefon"
    },
    {
      "word": "Samolot"
    },
    {
      "word": "Komputer"
    },
    {
      "word": "Rower"
    },
    {
      "word": "Zamek"
    },
    {
      "word": "Kaktus"
    },
    {
      "word": "Traktor"
    },
    {
      "word": "Latarnia"
    },
    {
      "word": "Księżyc"
    },
    {
      "word": "Wulkan"
    },
    {
      "word": "Tęcza"
    },
    {
      "word": "Żyrafa"
    },
    {
      "word": "Dinozaur"
    },
    {
      "word": "Fortepian"
    },
    {
      "word": "Mikrofon"
    },
    {
      "word": "Lodówka"
    },
    {
      "word": "Koparka"
    },
    {
      "word": "Motocykl"
    },
    {
      "word": "Autobus"
    },
    {
      "word": "Helikopter"
    },
    {
      "word": "Łyżka"
    },
    {
      "word": "Widelec"
    },
    {
      "word": "Garnek"
    },
    {
      "word": "Kubek"
    },
    {
      "word": "Szafa"
    },
    {
      "word": "Kanapa"
    },
    {
      "word": "Dywan"
    },
    {
      "word": "Zegarek"
    },
    {
      "word": "Okulary"
    },
    {
      "word": "Portfel"
    },
    {
      "word": "Walizka"
    },
    {
      "word": "Plecak"
    },
    {
      "word": "Kask"
    },
    {
      "word": "Krawat"
    },
    {
      "word": "Kapelusz"
    },
    {
      "word": "Butelka"
    },
    {
      "word": "Świeca"
    },
    {
      "word": "Zapałka"
    },
    {
      "word": "Latarka"
    },
    {
      "word": "Kamera"
    },
    {
      "word": "Aparat"
    },
    {
      "word": "Telewizor"
    },
    {
      "word": "Głośnik"
    },
    {
      "word": "Słuchawki"
    },
    {
      "word": "Klawiatura"
    },
    {
      "word": "Myszka"
    },
    {
      "word": "Monitor"
    },
    {
      "word": "Drukarka"
    },
    {
      "word": "Tablet"
    },
    {
      "word": "Smartfon"
    },
    {
      "word": "Ładowarka"
    },
    {
      "word": "Bateria"
    },
    {
      "word": "Kabel"
    },
    {
      "word": "Pilot"
    },
    {
      "word": "Konsola"
    },
    {
      "word": "Joystick"
    },
    {
      "word": "Piłka"
    },
    {
      "word": "Rakieta"
    },
    {
      "word": "Narty"
    },
    {
      "word": "Deskorolka"
    },
    {
      "word": "Hulajnoga"
    },
    {
      "word": "Kajak"
    },
    {
      "word": "Żaglówka"
    },
    {
      "word": "Łódź"
    },
    {
      "word": "Statek"
    },
    {
      "word": "Kotwica"
    },
    {
      "word": "Wiosło"
    },
    {
      "word": "Kompas"
    },
    {
      "word": "Mapa"
    },
    {
      "word": "Globus"
    },
    {
      "word": "Lornetka"
    },
    {
      "word": "Teleskop"
    },
    {
      "word": "Mikroskop"
    },
    {
      "word": "Termometr"
    },
    {
      "word": "Waga"
    },
    {
      "word": "Młotek"
    },
    {
      "word": "Śrubokręt"
    },
    {
      "word": "Klucz"
    },
    {
      "word": "Piła"
    },
    {
      "word": "Wiertarka"
    },
    {
      "word": "Drabina"
    },
    {
      "word": "Łopata"
    },
    {
      "word": "Grabie"
    },
    {
      "word": "Konewka"
    },
    {
      "word": "Doniczka"
    },
    {
      "word": "Kwiat"
    },
    {
      "word": "Tulipan"
    },
    {
      "word": "Róża"
    },
    {
      "word": "Storczyk"
    },
    {
      "word": "Słonecznik"
    },
    {
      "word": "Drzewo"
    },
    {
      "word": "Dąb"
    },
    {
      "word": "Sosna"
    },
    {
      "word": "Brzoza"
    },
    {
      "word": "Klon"
    },
    {
      "word": "Liść"
    },
    {
      "word": "Korzeń"
    },
    {
      "word": "Grzyb"
    },
    {
      "word": "Muchomor"
    },
    {
      "word": "Pieczarka"
    },
    {
      "word": "Jabłko"
    },
    {
      "word": "Gruszka"
    },
    {
      "word": "Banan"
    },
    {
      "word": "Pomarańcza"
    },
    {
      "word": "Cytryna"
    },
    {
      "word": "Truskawka"
    },
    {
      "word": "Malina"
    },
    {
      "word": "Jagoda"
    },
    {
      "word": "Wiśnia"
    },
    {
      "word": "Czereśnia"
    },
    {
      "word": "Arbuz"
    },
    {
      "word": "Melon"
    },
    {
      "word": "Ananas"
    },
    {
      "word": "Mango"
    },
    {
      "word": "Awokado"
    },
    {
      "word": "Marchew"
    },
    {
      "word": "Ogórek"
    },
    {
      "word": "Papryka"
    },
    {
      "word": "Cebula"
    },
    {
      "word": "Czosnek"
    },
    {
      "word": "Ziemniak"
    },
    {
      "word": "Burak"
    },
    {
      "word": "Kapusta"
    },
    {
      "word": "Sałata"
    },
    {
      "word": "Brokuł"
    },
    {
      "word": "Kalafior"
    },
    {
      "word": "Dynia"
    },
    {
      "word": "Fasola"
    },
    {
      "word": "Groch"
    },
    {
      "word": "Ryż"
    },
    {
      "word": "Makaron"
    },
    {
      "word": "Chleb"
    },
    {
      "word": "Bułka"
    },
    {
      "word": "Ser"
    },
    {
      "word": "Masło"
    },
    {
      "word": "Jajko"
    },
    {
      "word": "Miód"
    },
    {
      "word": "Czekolada"
    },
    {
      "word": "Lody"
    },
    {
      "word": "Pączek"
    },
    {
      "word": "Pizza"
    },
    {
      "word": "Hamburger"
    },
    {
      "word": "Hotdog"
    },
    {
      "word": "Kebab"
    },
    {
      "word": "Sushi"
    },
    {
      "word": "Pierogi"
    },
    {
      "word": "Rosół"
    },
    {
      "word": "Zupa"
    },
    {
      "word": "Naleśnik"
    },
    {
      "word": "Gofr"
    },
    {
      "word": "Popcorn"
    },
    {
      "word": "Chipsy"
    },
    {
      "word": "Orzech"
    },
    {
      "word": "Migdał"
    },
    {
      "word": "Pistacja"
    },
    {
      "word": "Kawa"
    },
    {
      "word": "Herbata"
    },
    {
      "word": "Kakao"
    },
    {
      "word": "Lemoniada"
    },
    {
      "word": "Sok"
    },
    {
      "word": "Woda"
    },
    {
      "word": "Cola"
    },
    {
      "word": "Piwo"
    },
    {
      "word": "Wino"
    },
    {
      "word": "Wódka"
    },
    {
      "word": "Whisky"
    },
    {
      "word": "Szampan"
    },
    {
      "word": "Koktajl"
    },
    {
      "word": "Talerz"
    },
    {
      "word": "Miska"
    },
    {
      "word": "Taca"
    },
    {
      "word": "Serwetka"
    },
    {
      "word": "Obrus"
    },
    {
      "word": "Ścierka"
    },
    {
      "word": "Mop"
    },
    {
      "word": "Miotła"
    },
    {
      "word": "Odkurzacz"
    },
    {
      "word": "Żelazko"
    },
    {
      "word": "Deska"
    },
    {
      "word": "Podłoga"
    },
    {
      "word": "Sufit"
    },
    {
      "word": "Okno"
    },
    {
      "word": "Drzwi"
    },
    {
      "word": "Klamka"
    },
    {
      "word": "Dach"
    },
    {
      "word": "Kominek"
    },
    {
      "word": "Piec"
    },
    {
      "word": "Grzejnik"
    },
    {
      "word": "Kaloryfer"
    },
    {
      "word": "Kran"
    },
    {
      "word": "Zlew"
    },
    {
      "word": "Wanna"
    },
    {
      "word": "Prysznic"
    },
    {
      "word": "Toaleta"
    },
    {
      "word": "Lustro"
    },
    {
      "word": "Ręcznik"
    },
    {
      "word": "Mydło"
    },
    {
      "word": "Szampon"
    },
    {
      "word": "Szczoteczka"
    },
    {
      "word": "Pasta"
    },
    {
      "word": "Grzebień"
    },
    {
      "word": "Szczotka"
    },
    {
      "word": "Suszarka"
    },
    {
      "word": "Perfumy"
    },
    {
      "word": "Dezodorant"
    },
    {
      "word": "Krem"
    },
    {
      "word": "Pomadka"
    },
    {
      "word": "Tusz"
    },
    {
      "word": "Lakier"
    },
    {
      "word": "Nożyczki"
    },
    {
      "word": "Igła"
    },
    {
      "word": "Nitka"
    },
    {
      "word": "Guzik"
    },
    {
      "word": "Suwak"
    },
    {
      "word": "Skarpeta"
    },
    {
      "word": "But"
    },
    {
      "word": "Klapek"
    },
    {
      "word": "Kalosz"
    },
    {
      "word": "Kurtka"
    },
    {
      "word": "Płaszcz"
    },
    {
      "word": "Sweter"
    },
    {
      "word": "Koszula"
    },
    {
      "word": "Spodnie"
    },
    {
      "word": "Spódnica"
    },
    {
      "word": "Sukienka"
    },
    {
      "word": "Marynarka"
    },
    {
      "word": "Garnitur"
    },
    {
      "word": "Pasek"
    },
    {
      "word": "Rękawiczka"
    },
    {
      "word": "Szalik"
    },
    {
      "word": "Czapka"
    },
    {
      "word": "Beret"
    },
    {
      "word": "Pielucha"
    },
    {
      "word": "Wózek"
    },
    {
      "word": "Łóżeczko"
    },
    {
      "word": "Kołyska"
    },
    {
      "word": "Smoczek"
    },
    {
      "word": "Grzechotka"
    },
    {
      "word": "Lalka"
    },
    {
      "word": "Miś"
    },
    {
      "word": "Klocki"
    },
    {
      "word": "Puzzle"
    },
    {
      "word": "Piłeczka"
    },
    {
      "word": "Balon"
    },
    {
      "word": "Jojo"
    },
    {
      "word": "Kredka"
    },
    {
      "word": "Ołówek"
    },
    {
      "word": "Długopis"
    },
    {
      "word": "Piórnik"
    },
    {
      "word": "Zeszyt"
    },
    {
      "word": "Książka"
    },
    {
      "word": "Gazeta"
    },
    {
      "word": "Komiks"
    },
    {
      "word": "Plakat"
    },
    {
      "word": "Obraz"
    },
    {
      "word": "Rzeźba"
    },
    {
      "word": "Figurka"
    },
    {
      "word": "Maskotka"
    },
    {
      "word": "Medal"
    },
    {
      "word": "Dyplom"
    },
    {
      "word": "Moneta"
    },
    {
      "word": "Banknot"
    },
    {
      "word": "Karta"
    },
    {
      "word": "Dokument"
    },
    {
      "word": "Paszport"
    },
    {
      "word": "Dowód"
    },
    {
      "word": "Bilet"
    },
    {
      "word": "Paragon"
    },
    {
      "word": "Faktura"
    },
    {
      "word": "Koperta"
    },
    {
      "word": "Znaczek"
    },
    {
      "word": "Paczka"
    },
    {
      "word": "Pudełko"
    },
    {
      "word": "Karton"
    },
    {
      "word": "Torba"
    },
    {
      "word": "Reklamówka"
    },
    {
      "word": "Koszyk"
    },
    {
      "word": "Wiadro"
    },
    {
      "word": "Słoik"
    },
    {
      "word": "Puszka"
    },
    {
      "word": "Pojemnik"
    },
    {
      "word": "Wazon"
    },
    {
      "word": "Donica"
    },
    {
      "word": "Świecznik"
    },
    {
      "word": "Znicz"
    },
    {
      "word": "Krzyż"
    },
    {
      "word": "Różaniec"
    },
    {
      "word": "Anioł"
    },
    {
      "word": "Diabeł"
    },
    {
      "word": "Duch"
    },
    {
      "word": "Potwór"
    },
    {
      "word": "Smok"
    },
    {
      "word": "Jednorożec"
    },
    {
      "word": "Syrena"
    },
    {
      "word": "Wampir"
    },
    {
      "word": "Zombie"
    },
    {
      "word": "Wilkołak"
    },
    {
      "word": "Wróżka"
    },
    {
      "word": "Czarodziej"
    },
    {
      "word": "Rycerz"
    },
    {
      "word": "Król"
    },
    {
      "word": "Królowa"
    },
    {
      "word": "Książę"
    },
    {
      "word": "Księżniczka"
    },
    {
      "word": "Pirat"
    },
    {
      "word": "Ninja"
    },
    {
      "word": "Robot"
    },
    {
      "word": "Kosmita"
    },
    {
      "word": "Astronauta"
    },
    {
      "word": "Kierowca"
    },
    {
      "word": "Lekarz"
    },
    {
      "word": "Dentysta"
    },
    {
      "word": "Pielęgniarka"
    },
    {
      "word": "Strażak"
    },
    {
      "word": "Policjant"
    },
    {
      "word": "Żołnierz"
    },
    {
      "word": "Kucharz"
    },
    {
      "word": "Kelner"
    },
    {
      "word": "Fryzjer"
    },
    {
      "word": "Mechanik"
    },
    {
      "word": "Hydraulik"
    },
    {
      "word": "Elektryk"
    },
    {
      "word": "Nauczyciel"
    },
    {
      "word": "Uczeń"
    },
    {
      "word": "Student"
    },
    {
      "word": "Sportowiec"
    },
    {
      "word": "Sędzia"
    },
    {
      "word": "Trener"
    },
    {
      "word": "Aktor"
    },
    {
      "word": "Piosenkarz"
    },
    {
      "word": "Tancerz"
    },
    {
      "word": "Malarz"
    },
    {
      "word": "Rzeźbiarz"
    },
    {
      "word": "Fotograf"
    },
    {
      "word": "Youtuber"
    },
    {
      "word": "Influencer"
    },
    {
      "word": "Streamer"
    },
    {
      "word": "Gamer"
    },
    {
      "word": "Haker"
    },
    {
      "word": "Detektyw"
    },
    {
      "word": "Szpieg"
    },
    {
      "word": "Agent"
    },
    {
      "word": "Prezes"
    },
    {
      "word": "Szef"
    },
    {
      "word": "Burmistrz"
    },
    {
      "word": "Sołtys"
    },
    {
      "word": "Sąsiad"
    },
    {
      "word": "Teściowa"
    },
    {
      "word": "Wujek"
    },
    {
      "word": "Ciocia"
    },
    {
      "word": "Kuzyn"
    },
    {
      "word": "Babcia"
    },
    {
      "word": "Dziadek"
    },
    {
      "word": "Mama"
    },
    {
      "word": "Tata"
    },
    {
      "word": "Brat"
    },
    {
      "word": "Siostra"
    },
    {
      "word": "Dziecko"
    },
    {
      "word": "Niemowlę"
    },
    {
      "word": "Bliźniak"
    },
    {
      "word": "Przyjaciel"
    },
    {
      "word": "Wróg"
    },
    {
      "word": "Kolega"
    },
    {
      "word": "Dziewczyna"
    },
    {
      "word": "Chłopak"
    },
    {
      "word": "Partner"
    },
    {
      "word": "Mąż"
    },
    {
      "word": "Żona"
    },
    {
      "word": "Wdowiec"
    },
    {
      "word": "Singiel"
    },
    {
      "word": "Panna"
    },
    {
      "word": "Kawaler"
    },
    {
      "word": "Paparazzi"
    },
    {
      "word": "Celebryta"
    },
    {
      "word": "Milioner"
    },
    {
      "word": "Bankier"
    },
    {
      "word": "Biznesmen"
    },
    {
      "word": "Przedsiębiorca"
    },
    {
      "word": "Sprzedawca"
    },
    {
      "word": "Klient"
    },
    {
      "word": "Turysta"
    },
    {
      "word": "Podróżnik"
    },
    {
      "word": "Odkrywca"
    },
    {
      "word": "Alpinista"
    },
    {
      "word": "Nurek"
    },
    {
      "word": "Wędkarz"
    },
    {
      "word": "Myśliwy"
    },
    {
      "word": "Rolnik"
    }
  ],
  "rewolwer": [
    {
      "word": "Tajemnica"
    },
    {
      "word": "Bumerang"
    },
    {
      "word": "Kameleon"
    },
    {
      "word": "Echo"
    },
    {
      "word": "Labirynt"
    },
    {
      "word": "Kompas"
    },
    {
      "word": "Fatamorgana"
    },
    {
      "word": "Wulkan"
    },
    {
      "word": "Kaktus"
    },
    {
      "word": "Szeryf"
    },
    {
      "word": "Siodło"
    },
    {
      "word": "Złoto"
    },
    {
      "word": "Burza"
    },
    {
      "word": "Księżyc"
    },
    {
      "word": "Pirania"
    },
    {
      "word": "Dżungla"
    },
    {
      "word": "Skarb"
    },
    {
      "word": "Trzęsienie"
    },
    {
      "word": "Dinozaur"
    },
    {
      "word": "Wampir"
    },
    {
      "word": "Zombie"
    },
    {
      "word": "Potwór"
    },
    {
      "word": "Smok"
    },
    {
      "word": "Jednorożec"
    },
    {
      "word": "Syrena"
    },
    {
      "word": "Kosmita"
    },
    {
      "word": "Robot"
    },
    {
      "word": "Ninja"
    },
    {
      "word": "Pirat"
    },
    {
      "word": "Gladiator"
    },
    {
      "word": "Samuraj"
    },
    {
      "word": "Wiking"
    },
    {
      "word": "Rycerz"
    },
    {
      "word": "Cesarz"
    },
    {
      "word": "Królowa"
    },
    {
      "word": "Detektyw"
    },
    {
      "word": "Szpieg"
    },
    {
      "word": "Gangster"
    },
    {
      "word": "Mafioso"
    },
    {
      "word": "Hazard"
    },
    {
      "word": "Ruletka"
    },
    {
      "word": "Poker"
    },
    {
      "word": "Kasyno"
    },
    {
      "word": "Alkohol"
    },
    {
      "word": "Whisky"
    },
    {
      "word": "Wódka"
    },
    {
      "word": "Tequila"
    },
    {
      "word": "Szampan"
    },
    {
      "word": "Piwo"
    },
    {
      "word": "Wino"
    },
    {
      "word": "Kokaina"
    },
    {
      "word": "Marihuana"
    },
    {
      "word": "Amfetamina"
    },
    {
      "word": "Grzybki"
    },
    {
      "word": "Tabu"
    },
    {
      "word": "Orgazm"
    },
    {
      "word": "Seks"
    },
    {
      "word": "Randka"
    },
    {
      "word": "Zdrada"
    },
    {
      "word": "Flirt"
    },
    {
      "word": "Nagość"
    },
    {
      "word": "Prezerwatywa"
    },
    {
      "word": "Wibrator"
    },
    {
      "word": "BDSM"
    },
    {
      "word": "Kac"
    },
    {
      "word": "Impreza"
    },
    {
      "word": "Afterparty"
    },
    {
      "word": "Karaoke"
    },
    {
      "word": "Striptiz"
    },
    {
      "word": "Taniec"
    },
    {
      "word": "Disco"
    },
    {
      "word": "Techno"
    },
    {
      "word": "Rap"
    },
    {
      "word": "Rock"
    },
    {
      "word": "Metal"
    },
    {
      "word": "Jazz"
    },
    {
      "word": "Opera"
    },
    {
      "word": "Balet"
    },
    {
      "word": "Kabaret"
    },
    {
      "word": "Stand-up"
    },
    {
      "word": "Mem"
    },
    {
      "word": "Tiktok"
    },
    {
      "word": "Instagram"
    },
    {
      "word": "Youtube"
    },
    {
      "word": "Podcast"
    },
    {
      "word": "Streamer"
    },
    {
      "word": "Influencer"
    },
    {
      "word": "Hashtag"
    },
    {
      "word": "Selfie"
    },
    {
      "word": "Viral"
    },
    {
      "word": "Challenge"
    },
    {
      "word": "Hejt"
    },
    {
      "word": "Drama"
    },
    {
      "word": "Plotka"
    },
    {
      "word": "Skandal"
    },
    {
      "word": "Afera"
    },
    {
      "word": "Przekręt"
    },
    {
      "word": "Oszustwo"
    },
    {
      "word": "Kłamstwo"
    },
    {
      "word": "Sekret"
    },
    {
      "word": "Wstyd"
    },
    {
      "word": "Żenada"
    },
    {
      "word": "Obciach"
    },
    {
      "word": "Przypał"
    },
    {
      "word": "Kompromitacja"
    },
    {
      "word": "Szok"
    },
    {
      "word": "Strach"
    },
    {
      "word": "Panika"
    },
    {
      "word": "Histeria"
    },
    {
      "word": "Euforia"
    },
    {
      "word": "Zazdrość"
    },
    {
      "word": "Miłość"
    },
    {
      "word": "Nienawiść"
    },
    {
      "word": "Przyjaźń"
    },
    {
      "word": "Samotność"
    },
    {
      "word": "Depresja"
    },
    {
      "word": "Adrenalina"
    },
    {
      "word": "Ryzyko"
    },
    {
      "word": "Hazardzista"
    },
    {
      "word": "Milioner"
    },
    {
      "word": "Bankrut"
    },
    {
      "word": "Luksus"
    },
    {
      "word": "Bieda"
    },
    {
      "word": "Bogactwo"
    },
    {
      "word": "Inflacja"
    },
    {
      "word": "Podatek"
    },
    {
      "word": "Kredyt"
    },
    {
      "word": "Hipoteka"
    },
    {
      "word": "Rata"
    },
    {
      "word": "Gotówka"
    },
    {
      "word": "Bitcoin"
    },
    {
      "word": "Kryptowaluta"
    },
    {
      "word": "Giełda"
    },
    {
      "word": "Akcja"
    },
    {
      "word": "Obligacja"
    },
    {
      "word": "Inwestycja"
    },
    {
      "word": "Biznes"
    },
    {
      "word": "Startup"
    },
    {
      "word": "Marketing"
    },
    {
      "word": "Reklama"
    },
    {
      "word": "Promocja"
    },
    {
      "word": "Wyprzedaż"
    },
    {
      "word": "Allegro"
    },
    {
      "word": "Licytacja"
    },
    {
      "word": "Aukcja"
    },
    {
      "word": "Zwrot"
    },
    {
      "word": "Paczka"
    },
    {
      "word": "Kurier"
    },
    {
      "word": "Magazyn"
    },
    {
      "word": "Kontener"
    },
    {
      "word": "Paleta"
    },
    {
      "word": "Faktura"
    },
    {
      "word": "Paragon"
    },
    {
      "word": "Gwarancja"
    },
    {
      "word": "Reklamacja"
    },
    {
      "word": "Awaria"
    },
    {
      "word": "Usterka"
    },
    {
      "word": "Naprawa"
    },
    {
      "word": "Mechanik"
    },
    {
      "word": "Silnik"
    },
    {
      "word": "Turbina"
    },
    {
      "word": "Sprzęgło"
    },
    {
      "word": "Hamulce"
    },
    {
      "word": "Opona"
    },
    {
      "word": "Felga"
    },
    {
      "word": "Lakier"
    },
    {
      "word": "Karoseria"
    },
    {
      "word": "Diesel"
    },
    {
      "word": "Benzyna"
    },
    {
      "word": "Elektryk"
    },
    {
      "word": "Hybryda"
    },
    {
      "word": "Tesla"
    },
    {
      "word": "BMW"
    },
    {
      "word": "Audi"
    },
    {
      "word": "Mercedes"
    },
    {
      "word": "Ferrari"
    },
    {
      "word": "Lamborghini"
    },
    {
      "word": "Porsche"
    },
    {
      "word": "Fiat"
    },
    {
      "word": "Maluch"
    },
    {
      "word": "Traktor"
    },
    {
      "word": "Koparka"
    },
    {
      "word": "Czołg"
    },
    {
      "word": "Helikopter"
    },
    {
      "word": "Samolot"
    },
    {
      "word": "Rakieta"
    },
    {
      "word": "Satelita"
    },
    {
      "word": "Orbita"
    },
    {
      "word": "Galaktyka"
    },
    {
      "word": "Czarna"
    },
    {
      "word": "Dziura"
    },
    {
      "word": "Mars"
    },
    {
      "word": "Wenus"
    },
    {
      "word": "Jowisz"
    },
    {
      "word": "Saturn"
    },
    {
      "word": "Pluton"
    },
    {
      "word": "Kometa"
    },
    {
      "word": "Meteoryt"
    },
    {
      "word": "Asteroida"
    },
    {
      "word": "Kosmos"
    },
    {
      "word": "Astronauta"
    },
    {
      "word": "UFO"
    },
    {
      "word": "Alien"
    },
    {
      "word": "Grawitacja"
    },
    {
      "word": "Teleportacja"
    },
    {
      "word": "Podróż"
    },
    {
      "word": "Wakacje"
    },
    {
      "word": "Urlop"
    },
    {
      "word": "Hotel"
    },
    {
      "word": "Hostel"
    },
    {
      "word": "Camping"
    },
    {
      "word": "Namiot"
    },
    {
      "word": "Plaża"
    },
    {
      "word": "Basen"
    },
    {
      "word": "Sauna"
    },
    {
      "word": "Jacuzzi"
    },
    {
      "word": "Spa"
    },
    {
      "word": "Masaż"
    },
    {
      "word": "Tatuaż"
    },
    {
      "word": "Piercing"
    },
    {
      "word": "Fryzura"
    },
    {
      "word": "Broda"
    },
    {
      "word": "Wąsy"
    },
    {
      "word": "Peruka"
    },
    {
      "word": "Makijaż"
    },
    {
      "word": "Puder"
    },
    {
      "word": "Szminka"
    },
    {
      "word": "Paznokcie"
    },
    {
      "word": "Manicure"
    },
    {
      "word": "Pedicure"
    },
    {
      "word": "Moda"
    },
    {
      "word": "Styl"
    },
    {
      "word": "Trend"
    },
    {
      "word": "Vintage"
    },
    {
      "word": "Garnitur"
    },
    {
      "word": "Smoking"
    },
    {
      "word": "Suknia"
    },
    {
      "word": "Bikini"
    },
    {
      "word": "Klapki"
    },
    {
      "word": "Szpilki"
    },
    {
      "word": "Dres"
    },
    {
      "word": "Leginsy"
    },
    {
      "word": "Kalesony"
    },
    {
      "word": "Majtki"
    },
    {
      "word": "Skarpety"
    },
    {
      "word": "Kapelusz"
    },
    {
      "word": "Czapka"
    },
    {
      "word": "Kask"
    },
    {
      "word": "Maska"
    },
    {
      "word": "Kostium"
    },
    {
      "word": "Peleryna"
    },
    {
      "word": "Korona"
    },
    {
      "word": "Berło"
    },
    {
      "word": "Miecz"
    },
    {
      "word": "Sztylet"
    },
    {
      "word": "Topór"
    },
    {
      "word": "Łuk"
    },
    {
      "word": "Kusza"
    },
    {
      "word": "Tarcza"
    },
    {
      "word": "Pancerz"
    },
    {
      "word": "Dynamit"
    },
    {
      "word": "Granat"
    },
    {
      "word": "Bomba"
    },
    {
      "word": "Petarda"
    },
    {
      "word": "Fajerwerk"
    },
    {
      "word": "Pistolet"
    },
    {
      "word": "Rewolwer"
    },
    {
      "word": "Strzelba"
    },
    {
      "word": "Karabin"
    },
    {
      "word": "Naboje"
    },
    {
      "word": "Amunicja"
    },
    {
      "word": "Policja"
    },
    {
      "word": "Więzienie"
    },
    {
      "word": "Cela"
    },
    {
      "word": "Prokurator"
    },
    {
      "word": "Sędzia"
    },
    {
      "word": "Adwokat"
    },
    {
      "word": "Wyrok"
    },
    {
      "word": "Mandat"
    },
    {
      "word": "Kontrola"
    },
    {
      "word": "Alkomat"
    },
    {
      "word": "Trzeźwość"
    },
    {
      "word": "Przemytnik"
    },
    {
      "word": "Dealer"
    },
    {
      "word": "Narkotyk"
    },
    {
      "word": "Dilerka"
    },
    {
      "word": "Melina"
    },
    {
      "word": "Burdel"
    },
    {
      "word": "Bluff"
    },
    {
      "word": "Blef"
    },
    {
      "word": "As"
    },
    {
      "word": "Król"
    },
    {
      "word": "Dama"
    },
    {
      "word": "Walet"
    },
    {
      "word": "Joker"
    },
    {
      "word": "Karo"
    },
    {
      "word": "Pik"
    },
    {
      "word": "Kier"
    },
    {
      "word": "Trefl"
    },
    {
      "word": "Szachy"
    },
    {
      "word": "Mat"
    },
    {
      "word": "Pat"
    },
    {
      "word": "Gambit"
    },
    {
      "word": "Debiut"
    },
    {
      "word": "Turniej"
    },
    {
      "word": "Mecz"
    },
    {
      "word": "Gol"
    },
    {
      "word": "Karny"
    },
    {
      "word": "Spalony"
    },
    {
      "word": "VAR"
    },
    {
      "word": "Kibic"
    },
    {
      "word": "Ultras"
    },
    {
      "word": "Derby"
    },
    {
      "word": "Transfer"
    },
    {
      "word": "Kontrakt"
    },
    {
      "word": "Agent"
    },
    {
      "word": "Menadżer"
    },
    {
      "word": "Trener"
    },
    {
      "word": "Kontuzja"
    },
    {
      "word": "Doping"
    },
    {
      "word": "Steryd"
    },
    {
      "word": "Suplement"
    },
    {
      "word": "Białko"
    },
    {
      "word": "Kreatyna"
    },
    {
      "word": "Siłownia"
    },
    {
      "word": "Hantla"
    },
    {
      "word": "Sztanga"
    },
    {
      "word": "Bieżnia"
    },
    {
      "word": "Maraton"
    },
    {
      "word": "Sprint"
    },
    {
      "word": "Triathlon"
    },
    {
      "word": "Boks"
    },
    {
      "word": "MMA"
    },
    {
      "word": "UFC"
    },
    {
      "word": "Zapasy"
    },
    {
      "word": "Judo"
    },
    {
      "word": "Karate"
    },
    {
      "word": "Taekwondo"
    },
    {
      "word": "Kickboxing"
    },
    {
      "word": "Tenis"
    },
    {
      "word": "Padel"
    },
    {
      "word": "Squash"
    },
    {
      "word": "Golf"
    },
    {
      "word": "Bilard"
    },
    {
      "word": "Kręgle"
    },
    {
      "word": "Dart"
    },
    {
      "word": "Rzutki"
    },
    {
      "word": "Brydż"
    },
    {
      "word": "Makao"
    },
    {
      "word": "Uno"
    },
    {
      "word": "Monopoly"
    },
    {
      "word": "Scrabble"
    },
    {
      "word": "Kalambury"
    },
    {
      "word": "Quiz"
    },
    {
      "word": "Zagadka"
    },
    {
      "word": "Łamigłówka"
    },
    {
      "word": "Puzzle"
    },
    {
      "word": "Lego"
    },
    {
      "word": "Klocki"
    },
    {
      "word": "Model"
    },
    {
      "word": "Makieta"
    },
    {
      "word": "Kolekcja"
    },
    {
      "word": "Komiks"
    },
    {
      "word": "Manga"
    },
    {
      "word": "Anime"
    },
    {
      "word": "Cosplay"
    },
    {
      "word": "Fantastyka"
    },
    {
      "word": "Horror"
    },
    {
      "word": "Thriller"
    },
    {
      "word": "Komedia"
    },
    {
      "word": "Dramat"
    },
    {
      "word": "Romans"
    },
    {
      "word": "Western"
    },
    {
      "word": "Musical"
    },
    {
      "word": "Serial"
    },
    {
      "word": "Film"
    },
    {
      "word": "Premiera"
    },
    {
      "word": "Oscar"
    },
    {
      "word": "Emmy"
    },
    {
      "word": "Cannes"
    },
    {
      "word": "Reżyser"
    },
    {
      "word": "Scenariusz"
    },
    {
      "word": "Aktor"
    },
    {
      "word": "Statysta"
    },
    {
      "word": "Kaskader"
    },
    {
      "word": "Dubler"
    },
    {
      "word": "Kamera"
    },
    {
      "word": "Obiektyw"
    },
    {
      "word": "Montaż"
    },
    {
      "word": "Efekty"
    },
    {
      "word": "CGI"
    },
    {
      "word": "Animacja"
    },
    {
      "word": "Dubbing"
    },
    {
      "word": "Napisy"
    },
    {
      "word": "Trailer"
    },
    {
      "word": "Zwiastun"
    },
    {
      "word": "Spoiler"
    },
    {
      "word": "Finał"
    },
    {
      "word": "Cliffhanger"
    },
    {
      "word": "Sequel"
    }
  ],
  "9_5s": [
    {
      "prompt": "Wymień rzeczy, które zabierasz na wakacje"
    },
    {
      "prompt": "Wymień powody spóźnienia do pracy"
    },
    {
      "prompt": "Wymień rzeczy w lodówce"
    },
    {
      "prompt": "Wymień rzeczy w łazience"
    },
    {
      "prompt": "Wymień rzeczy w damskiej torebce"
    },
    {
      "prompt": "Wymień rzeczy w samochodzie"
    },
    {
      "prompt": "Wymień rzeczy w plecaku ucznia"
    },
    {
      "prompt": "Wymień rzeczy na weselu"
    },
    {
      "prompt": "Wymień rzeczy na grillu"
    },
    {
      "prompt": "Wymień rzeczy na plaży"
    },
    {
      "prompt": "Wymień rzeczy w przedszkolu"
    },
    {
      "prompt": "Wymień rzeczy w szkole"
    },
    {
      "prompt": "Wymień rzeczy w szpitalu"
    },
    {
      "prompt": "Wymień rzeczy w kuchni"
    },
    {
      "prompt": "Wymień rzeczy w garażu"
    },
    {
      "prompt": "Wymień rzeczy w hotelu"
    },
    {
      "prompt": "Wymień rzeczy w samolocie"
    },
    {
      "prompt": "Wymień rzeczy na stacji benzynowej"
    },
    {
      "prompt": "Wymień rzeczy na siłowni"
    },
    {
      "prompt": "Wymień rzeczy na imprezie"
    },
    {
      "prompt": "Wymień rzeczy, które można zgubić"
    },
    {
      "prompt": "Wymień rzeczy, które się tłuką"
    },
    {
      "prompt": "Wymień rzeczy, które śmierdzą"
    },
    {
      "prompt": "Wymień rzeczy, które są czerwone"
    },
    {
      "prompt": "Wymień rzeczy, które są drogie"
    },
    {
      "prompt": "Wymień rzeczy, które są miękkie"
    },
    {
      "prompt": "Wymień rzeczy, które są zimne"
    },
    {
      "prompt": "Wymień rzeczy, które robią hałas"
    },
    {
      "prompt": "Wymień rzeczy, które świecą"
    },
    {
      "prompt": "Wymień rzeczy, które latają"
    },
    {
      "prompt": "Wymień rzeczy, które pływają"
    },
    {
      "prompt": "Wymień rzeczy, które można zjeść na śniadanie"
    },
    {
      "prompt": "Wymień rzeczy, które można zamówić w pizzerii"
    },
    {
      "prompt": "Wymień rzeczy, które kupujesz w aptece"
    },
    {
      "prompt": "Wymień rzeczy, które robisz przed snem"
    },
    {
      "prompt": "Wymień rzeczy, które robisz po przebudzeniu"
    },
    {
      "prompt": "Wymień rzeczy, które robisz na randce"
    },
    {
      "prompt": "Wymień rzeczy, które robisz na urlopie"
    },
    {
      "prompt": "Wymień rzeczy, które robisz w weekend"
    },
    {
      "prompt": "Wymień rzeczy, które robisz po alkoholu"
    },
    {
      "prompt": "Wymień rzeczy, których nie wypada robić publicznie"
    },
    {
      "prompt": "Wymień rzeczy, których boisz się w ciemności"
    },
    {
      "prompt": "Wymień rzeczy, które poprawiają humor"
    },
    {
      "prompt": "Wymień rzeczy, które denerwują kierowców"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz na bezludną wyspę"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć pod łóżkiem"
    },
    {
      "prompt": "Wymień rzeczy, które trzymasz w szufladzie"
    },
    {
      "prompt": "Wymień rzeczy, które można pożyczyć od sąsiada"
    },
    {
      "prompt": "Wymień rzeczy, które można zrobić z kartonu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w przedszkolu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w pracy"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w basenie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w lesie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na weselu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić bez telefonu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić za darmo"
    },
    {
      "prompt": "Wymień rzeczy, które można kolekcjonować"
    },
    {
      "prompt": "Wymień rzeczy, które można naprawić"
    },
    {
      "prompt": "Wymień rzeczy, które można zepsuć"
    },
    {
      "prompt": "Wymień rzeczy, które można zgubić na plaży"
    },
    {
      "prompt": "Wymień rzeczy, które są włączane pilotem"
    },
    {
      "prompt": "Wymień rzeczy, które mają kółka"
    },
    {
      "prompt": "Wymień rzeczy, które mają ekran"
    },
    {
      "prompt": "Wymień rzeczy, które mają zapach"
    },
    {
      "prompt": "Wymień rzeczy, które mają dziwny kształt"
    },
    {
      "prompt": "Wymień rzeczy, które kojarzą się z dzieciństwem"
    },
    {
      "prompt": "Wymień rzeczy, które kojarzą się z zimą"
    },
    {
      "prompt": "Wymień rzeczy, które kojarzą się z latem"
    },
    {
      "prompt": "Wymień rzeczy, które kojarzą się z Halloween"
    },
    {
      "prompt": "Wymień rzeczy, które kojarzą się ze świętami"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz do pracy"
    },
    {
      "prompt": "Wymień rzeczy, które kupujesz na stacji"
    },
    {
      "prompt": "Wymień rzeczy, które są w kieszeni"
    },
    {
      "prompt": "Wymień rzeczy, które są w szafie"
    },
    {
      "prompt": "Wymień rzeczy, które można zjeść na kolację"
    },
    {
      "prompt": "Wymień rzeczy, które można pić na ciepło"
    },
    {
      "prompt": "Wymień rzeczy, które można pić na zimno"
    },
    {
      "prompt": "Wymień rzeczy, które są okrągłe"
    },
    {
      "prompt": "Wymień rzeczy, które są kwadratowe"
    },
    {
      "prompt": "Wymień rzeczy, które są głośne"
    },
    {
      "prompt": "Wymień rzeczy, które są ciche"
    },
    {
      "prompt": "Wymień rzeczy, które są lepkie"
    },
    {
      "prompt": "Wymień rzeczy, które są ostre"
    },
    {
      "prompt": "Wymień rzeczy, które są słodkie"
    },
    {
      "prompt": "Wymień rzeczy, które są kwaśne"
    },
    {
      "prompt": "Wymień rzeczy, które są słone"
    },
    {
      "prompt": "Wymień rzeczy, które można ubrać"
    },
    {
      "prompt": "Wymień rzeczy, które zakładasz na głowę"
    },
    {
      "prompt": "Wymień rzeczy, które zakładasz na stopy"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz na randkę"
    },
    {
      "prompt": "Wymień rzeczy, które robisz, gdy pada deszcz"
    },
    {
      "prompt": "Wymień rzeczy, które robisz, gdy nie ma internetu"
    },
    {
      "prompt": "Wymień rzeczy, które robisz, gdy jesteś głodny"
    },
    {
      "prompt": "Wymień rzeczy, które robisz, gdy nie możesz zasnąć"
    },
    {
      "prompt": "Wymień rzeczy, które robisz, gdy jesteś zdenerwowany"
    },
    {
      "prompt": "Wymień rzeczy, które mogą obudzić sąsiadów"
    },
    {
      "prompt": "Wymień rzeczy, które mogą zepsuć imprezę"
    },
    {
      "prompt": "Wymień rzeczy, które mogą uratować imprezę"
    },
    {
      "prompt": "Wymień rzeczy, które można wygrać na loterii"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w lesie"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć na strychu"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w piwnicy"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w hotelu"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w szkole"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w szpitalu"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w sklepie"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć na weselu"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w toalecie"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w damskiej torebce"
    },
    {
      "prompt": "Wymień rzeczy, które można znaleźć w męskim portfelu"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz na koncert"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz na festiwal"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz pod namiot"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz w góry"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz na ryby"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz na siłownię"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz do kina"
    },
    {
      "prompt": "Wymień rzeczy, które zabierasz do szpitala"
    },
    {
      "prompt": "Wymień rzeczy, które można zrobić z telefonu"
    },
    {
      "prompt": "Wymień rzeczy, które można zrobić w samochodzie"
    },
    {
      "prompt": "Wymień rzeczy, które można zrobić w windzie"
    },
    {
      "prompt": "Wymień rzeczy, które można zrobić w kolejce"
    },
    {
      "prompt": "Wymień rzeczy, które można zrobić na przystanku"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po północy"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w wannie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na kanapie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na balkonie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w kuchni"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w ogrodzie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w biurze"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na wakacjach"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w deszczu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w śniegu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w wodzie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na świeżym powietrzu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić z przyjaciółmi"
    },
    {
      "prompt": "Wymień rzeczy, które można robić samemu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić za pieniądze"
    },
    {
      "prompt": "Wymień rzeczy, które można robić bez pieniędzy"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w nocy"
    },
    {
      "prompt": "Wymień rzeczy, które można robić rano"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w niedzielę"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w ferie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na emeryturze"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w szkole na przerwie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na imprezie firmowej"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na pierwszej randce"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po rozwodzie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po wypłacie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po wygranej"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po przegranej"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po kłótni"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po imprezie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po treningu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić przed ślubem"
    },
    {
      "prompt": "Wymień rzeczy, które można robić po ślubie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w kolejce do lekarza"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na lotnisku"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w pociągu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w autobusie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w taksówce"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na kempingu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w galerii handlowej"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w aquaparku"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na stadionie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w muzeum"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w teatrze"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w kinie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w kasynie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w klubie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w barze"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w restauracji"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w hotelu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w szpitalu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w domu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na działce"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na plaży"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w górach"
    },
    {
      "prompt": "Wymień rzeczy, które można robić nad jeziorem"
    },
    {
      "prompt": "Wymień rzeczy, które można robić nad morzem"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na wsi"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w mieście"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w garażu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w piwnicy"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na strychu"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w łazience"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w sypialni"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w salonie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić w windzie"
    },
    {
      "prompt": "Wymień rzeczy, które można robić na parkingu"
    },
    {
      "prompt": "Wymień trzy rzeczy, które zabierasz na wakacje"
    },
    {
      "prompt": "Wymień trzy powody spóźnienia do pracy"
    },
    {
      "prompt": "Wymień trzy rzeczy w lodówce"
    },
    {
      "prompt": "Wymień trzy rzeczy w łazience"
    },
    {
      "prompt": "Wymień trzy rzeczy w damskiej torebce"
    },
    {
      "prompt": "Wymień trzy rzeczy w samochodzie"
    },
    {
      "prompt": "Wymień trzy rzeczy w plecaku ucznia"
    },
    {
      "prompt": "Wymień trzy rzeczy na weselu"
    },
    {
      "prompt": "Wymień trzy rzeczy na grillu"
    },
    {
      "prompt": "Wymień trzy rzeczy na plaży"
    }
  ],
  "ankietowani": [
    {
      "question": "Co ludzie najczęściej robią zaraz po przebudzeniu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Kawa",
          "pts": 4,
          "aliases": [
            "kawa"
          ]
        },
        {
          "label": "Toaleta",
          "pts": 2,
          "aliases": [
            "toaleta"
          ]
        },
        {
          "label": "Prysznic",
          "pts": 1,
          "aliases": [
            "prysznic"
          ]
        }
      ]
    },
    {
      "question": "Co zabierasz na plażę?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Krem",
          "pts": 4,
          "aliases": [
            "krem"
          ]
        },
        {
          "label": "Klapki",
          "pts": 2,
          "aliases": [
            "klapki"
          ]
        },
        {
          "label": "Parasol",
          "pts": 1,
          "aliases": [
            "parasol"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej gubisz?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Telefon",
          "pts": 4,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Portfel",
          "pts": 2,
          "aliases": [
            "portfel"
          ]
        },
        {
          "label": "Okulary",
          "pts": 1,
          "aliases": [
            "okulary"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w lodówce?",
      "answers": [
        {
          "label": "Mleko",
          "pts": 6,
          "aliases": [
            "mleko"
          ]
        },
        {
          "label": "Ser",
          "pts": 4,
          "aliases": [
            "ser"
          ]
        },
        {
          "label": "Jajka",
          "pts": 2,
          "aliases": [
            "jajka"
          ]
        },
        {
          "label": "Masło",
          "pts": 1,
          "aliases": [
            "masło"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie jedzą na śniadanie?",
      "answers": [
        {
          "label": "Kanapki",
          "pts": 6,
          "aliases": [
            "kanapki"
          ]
        },
        {
          "label": "Jajka",
          "pts": 4,
          "aliases": [
            "jajka"
          ]
        },
        {
          "label": "Płatki",
          "pts": 2,
          "aliases": [
            "płatki"
          ]
        },
        {
          "label": "Parówki",
          "pts": 1,
          "aliases": [
            "parówki"
          ]
        }
      ]
    },
    {
      "question": "Co kojarzy się z zimą?",
      "answers": [
        {
          "label": "Śnieg",
          "pts": 6,
          "aliases": [
            "śnieg"
          ]
        },
        {
          "label": "Mróz",
          "pts": 4,
          "aliases": [
            "mróz"
          ]
        },
        {
          "label": "Sanki",
          "pts": 2,
          "aliases": [
            "sanki"
          ]
        },
        {
          "label": "Choinka",
          "pts": 1,
          "aliases": [
            "choinka"
          ]
        }
      ]
    },
    {
      "question": "Co kojarzy się z latem?",
      "answers": [
        {
          "label": "Plaża",
          "pts": 6,
          "aliases": [
            "plaża"
          ]
        },
        {
          "label": "Słońce",
          "pts": 4,
          "aliases": [
            "słońce"
          ]
        },
        {
          "label": "Lody",
          "pts": 2,
          "aliases": [
            "lody"
          ]
        },
        {
          "label": "Wakacje",
          "pts": 1,
          "aliases": [
            "wakacje"
          ]
        }
      ]
    },
    {
      "question": "Co robisz, gdy pada deszcz?",
      "answers": [
        {
          "label": "Śpię",
          "pts": 6,
          "aliases": [
            "śpię"
          ]
        },
        {
          "label": "Czytam",
          "pts": 4,
          "aliases": [
            "czytam"
          ]
        },
        {
          "label": "Oglądam",
          "pts": 2,
          "aliases": [
            "oglądam"
          ]
        },
        {
          "label": "Gotuję",
          "pts": 1,
          "aliases": [
            "gotuję"
          ]
        }
      ]
    },
    {
      "question": "Co można kupić na stacji benzynowej?",
      "answers": [
        {
          "label": "Paliwo",
          "pts": 6,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Hotdog",
          "pts": 4,
          "aliases": [
            "hotdog"
          ]
        },
        {
          "label": "Kawa",
          "pts": 2,
          "aliases": [
            "kawa"
          ]
        },
        {
          "label": "Woda",
          "pts": 1,
          "aliases": [
            "woda"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią w kolejce?",
      "answers": [
        {
          "label": "Czekają",
          "pts": 6,
          "aliases": [
            "czekają"
          ]
        },
        {
          "label": "Narzekają",
          "pts": 4,
          "aliases": [
            "narzekają"
          ]
        },
        {
          "label": "Czytają",
          "pts": 2,
          "aliases": [
            "czytają"
          ]
        },
        {
          "label": "Scrollują",
          "pts": 1,
          "aliases": [
            "scrollują"
          ]
        }
      ]
    },
    {
      "question": "Co zabierasz na wakacje?",
      "answers": [
        {
          "label": "Walizka",
          "pts": 6,
          "aliases": [
            "walizka"
          ]
        },
        {
          "label": "Telefon",
          "pts": 4,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Dokumenty",
          "pts": 2,
          "aliases": [
            "dokumenty"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 1,
          "aliases": [
            "pieniądze"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej zamawiasz w pizzerii?",
      "answers": [
        {
          "label": "Margherita",
          "pts": 6,
          "aliases": [
            "margherita"
          ]
        },
        {
          "label": "Pepperoni",
          "pts": 4,
          "aliases": [
            "pepperoni"
          ]
        },
        {
          "label": "Hawajska",
          "pts": 2,
          "aliases": [
            "hawajska"
          ]
        },
        {
          "label": "Capricciosa",
          "pts": 1,
          "aliases": [
            "capricciosa"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w damskiej torebce?",
      "answers": [
        {
          "label": "Pomadka",
          "pts": 6,
          "aliases": [
            "pomadka"
          ]
        },
        {
          "label": "Telefon",
          "pts": 4,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Portfel",
          "pts": 2,
          "aliases": [
            "portfel"
          ]
        },
        {
          "label": "Chusteczki",
          "pts": 1,
          "aliases": [
            "chusteczki"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w garażu?",
      "answers": [
        {
          "label": "Samochód",
          "pts": 6,
          "aliases": [
            "samochód"
          ]
        },
        {
          "label": "Rower",
          "pts": 4,
          "aliases": [
            "rower"
          ]
        },
        {
          "label": "Narzędzia",
          "pts": 2,
          "aliases": [
            "narzędzia"
          ]
        },
        {
          "label": "Opony",
          "pts": 1,
          "aliases": [
            "opony"
          ]
        }
      ]
    },
    {
      "question": "Co robisz, gdy nie możesz zasnąć?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Czytam",
          "pts": 4,
          "aliases": [
            "czytam"
          ]
        },
        {
          "label": "Muzyka",
          "pts": 2,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Liczę",
          "pts": 1,
          "aliases": [
            "liczę"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią na weselu?",
      "answers": [
        {
          "label": "Tańczą",
          "pts": 6,
          "aliases": [
            "tańczą"
          ]
        },
        {
          "label": "Jedzą",
          "pts": 4,
          "aliases": [
            "jedzą"
          ]
        },
        {
          "label": "Piją",
          "pts": 2,
          "aliases": [
            "piją"
          ]
        },
        {
          "label": "Śpiewają",
          "pts": 1,
          "aliases": [
            "śpiewają"
          ]
        }
      ]
    },
    {
      "question": "Co kojarzy się z urodzinami?",
      "answers": [
        {
          "label": "Tort",
          "pts": 6,
          "aliases": [
            "tort"
          ]
        },
        {
          "label": "Świeczki",
          "pts": 4,
          "aliases": [
            "świeczki"
          ]
        },
        {
          "label": "Prezenty",
          "pts": 2,
          "aliases": [
            "prezenty"
          ]
        },
        {
          "label": "Balony",
          "pts": 1,
          "aliases": [
            "balony"
          ]
        }
      ]
    },
    {
      "question": "Co można dostać na komunię?",
      "answers": [
        {
          "label": "Pieniądze",
          "pts": 6,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Rower",
          "pts": 4,
          "aliases": [
            "rower"
          ]
        },
        {
          "label": "Zegarek",
          "pts": 2,
          "aliases": [
            "zegarek"
          ]
        },
        {
          "label": "Biżuteria",
          "pts": 1,
          "aliases": [
            "biżuteria"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej stoi na biurku?",
      "answers": [
        {
          "label": "Laptop",
          "pts": 6,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Monitor",
          "pts": 4,
          "aliases": [
            "monitor"
          ]
        },
        {
          "label": "Kubek",
          "pts": 2,
          "aliases": [
            "kubek"
          ]
        },
        {
          "label": "Lampka",
          "pts": 1,
          "aliases": [
            "lampka"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w szkolnym plecaku?",
      "answers": [
        {
          "label": "Zeszyt",
          "pts": 6,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Książka",
          "pts": 4,
          "aliases": [
            "książka"
          ]
        },
        {
          "label": "Piórnik",
          "pts": 2,
          "aliases": [
            "piórnik"
          ]
        },
        {
          "label": "Kanapka",
          "pts": 1,
          "aliases": [
            "kanapka"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią w niedzielę?",
      "answers": [
        {
          "label": "Odpoczywają",
          "pts": 6,
          "aliases": [
            "odpoczywają"
          ]
        },
        {
          "label": "Jedzą",
          "pts": 4,
          "aliases": [
            "jedzą"
          ]
        },
        {
          "label": "Spacerują",
          "pts": 2,
          "aliases": [
            "spacerują"
          ]
        },
        {
          "label": "Sprzątają",
          "pts": 1,
          "aliases": [
            "sprzątają"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej kupujesz w piekarni?",
      "answers": [
        {
          "label": "Chleb",
          "pts": 6,
          "aliases": [
            "chleb"
          ]
        },
        {
          "label": "Bułki",
          "pts": 4,
          "aliases": [
            "bułki"
          ]
        },
        {
          "label": "Pączek",
          "pts": 2,
          "aliases": [
            "pączek"
          ]
        },
        {
          "label": "Drożdżówka",
          "pts": 1,
          "aliases": [
            "drożdżówka"
          ]
        }
      ]
    },
    {
      "question": "Co można zjeść w kinie?",
      "answers": [
        {
          "label": "Popcorn",
          "pts": 6,
          "aliases": [
            "popcorn"
          ]
        },
        {
          "label": "Nachosy",
          "pts": 4,
          "aliases": [
            "nachosy"
          ]
        },
        {
          "label": "Żelki",
          "pts": 2,
          "aliases": [
            "żelki"
          ]
        },
        {
          "label": "Chipsy",
          "pts": 1,
          "aliases": [
            "chipsy"
          ]
        }
      ]
    },
    {
      "question": "Co zabierasz na siłownię?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Buty",
          "pts": 2,
          "aliases": [
            "buty"
          ]
        },
        {
          "label": "Słuchawki",
          "pts": 1,
          "aliases": [
            "słuchawki"
          ]
        }
      ]
    },
    {
      "question": "Co robisz po powrocie z pracy?",
      "answers": [
        {
          "label": "Jem",
          "pts": 6,
          "aliases": [
            "jem"
          ]
        },
        {
          "label": "Odpoczywam",
          "pts": 4,
          "aliases": [
            "odpoczywam"
          ]
        },
        {
          "label": "Prysznic",
          "pts": 2,
          "aliases": [
            "prysznic"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w łazience?",
      "answers": [
        {
          "label": "Mydło",
          "pts": 6,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Pasta",
          "pts": 2,
          "aliases": [
            "pasta"
          ]
        },
        {
          "label": "Szampon",
          "pts": 1,
          "aliases": [
            "szampon"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią podczas grilla?",
      "answers": [
        {
          "label": "Jedzą",
          "pts": 6,
          "aliases": [
            "jedzą"
          ]
        },
        {
          "label": "Rozmawiają",
          "pts": 4,
          "aliases": [
            "rozmawiają"
          ]
        },
        {
          "label": "Piją",
          "pts": 2,
          "aliases": [
            "piją"
          ]
        },
        {
          "label": "Grillują",
          "pts": 1,
          "aliases": [
            "grillują"
          ]
        }
      ]
    },
    {
      "question": "Co kojarzy się z Wielkanocą?",
      "answers": [
        {
          "label": "Jajka",
          "pts": 6,
          "aliases": [
            "jajka"
          ]
        },
        {
          "label": "Zając",
          "pts": 4,
          "aliases": [
            "zając"
          ]
        },
        {
          "label": "Koszyk",
          "pts": 2,
          "aliases": [
            "koszyk"
          ]
        },
        {
          "label": "Mazurek",
          "pts": 1,
          "aliases": [
            "mazurek"
          ]
        }
      ]
    },
    {
      "question": "Co kojarzy się z Bożym Narodzeniem?",
      "answers": [
        {
          "label": "Choinka",
          "pts": 6,
          "aliases": [
            "choinka"
          ]
        },
        {
          "label": "Prezenty",
          "pts": 4,
          "aliases": [
            "prezenty"
          ]
        },
        {
          "label": "Opłatek",
          "pts": 2,
          "aliases": [
            "opłatek"
          ]
        },
        {
          "label": "Pierogi",
          "pts": 1,
          "aliases": [
            "pierogi"
          ]
        }
      ]
    },
    {
      "question": "Co można włożyć do kanapki?",
      "answers": [
        {
          "label": "Ser",
          "pts": 6,
          "aliases": [
            "ser"
          ]
        },
        {
          "label": "Szynka",
          "pts": 4,
          "aliases": [
            "szynka"
          ]
        },
        {
          "label": "Pomidor",
          "pts": 2,
          "aliases": [
            "pomidor"
          ]
        },
        {
          "label": "Sałata",
          "pts": 1,
          "aliases": [
            "sałata"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej pijesz rano?",
      "answers": [
        {
          "label": "Kawa",
          "pts": 6,
          "aliases": [
            "kawa"
          ]
        },
        {
          "label": "Herbata",
          "pts": 4,
          "aliases": [
            "herbata"
          ]
        },
        {
          "label": "Woda",
          "pts": 2,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Sok",
          "pts": 1,
          "aliases": [
            "sok"
          ]
        }
      ]
    },
    {
      "question": "Co może zepsuć wakacje?",
      "answers": [
        {
          "label": "Deszcz",
          "pts": 6,
          "aliases": [
            "deszcz"
          ]
        },
        {
          "label": "Choroba",
          "pts": 4,
          "aliases": [
            "choroba"
          ]
        },
        {
          "label": "Awaria",
          "pts": 2,
          "aliases": [
            "awaria"
          ]
        },
        {
          "label": "Kłótnia",
          "pts": 1,
          "aliases": [
            "kłótnia"
          ]
        }
      ]
    },
    {
      "question": "Co robisz, gdy boli cię głowa?",
      "answers": [
        {
          "label": "Tabletka",
          "pts": 6,
          "aliases": [
            "tabletka"
          ]
        },
        {
          "label": "Sen",
          "pts": 4,
          "aliases": [
            "sen"
          ]
        },
        {
          "label": "Woda",
          "pts": 2,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Odpoczynek",
          "pts": 1,
          "aliases": [
            "odpoczynek"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w lesie?",
      "answers": [
        {
          "label": "Grzyby",
          "pts": 6,
          "aliases": [
            "grzyby"
          ]
        },
        {
          "label": "Drzewa",
          "pts": 4,
          "aliases": [
            "drzewa"
          ]
        },
        {
          "label": "Jagody",
          "pts": 2,
          "aliases": [
            "jagody"
          ]
        },
        {
          "label": "Zwierzęta",
          "pts": 1,
          "aliases": [
            "zwierzęta"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią na plaży?",
      "answers": [
        {
          "label": "Opalają",
          "pts": 6,
          "aliases": [
            "opalają"
          ]
        },
        {
          "label": "Pływają",
          "pts": 4,
          "aliases": [
            "pływają"
          ]
        },
        {
          "label": "Czytają",
          "pts": 2,
          "aliases": [
            "czytają"
          ]
        },
        {
          "label": "Budują",
          "pts": 1,
          "aliases": [
            "budują"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej stoi w salonie?",
      "answers": [
        {
          "label": "Kanapa",
          "pts": 6,
          "aliases": [
            "kanapa"
          ]
        },
        {
          "label": "Telewizor",
          "pts": 4,
          "aliases": [
            "telewizor"
          ]
        },
        {
          "label": "Stół",
          "pts": 2,
          "aliases": [
            "stół"
          ]
        },
        {
          "label": "Fotel",
          "pts": 1,
          "aliases": [
            "fotel"
          ]
        }
      ]
    },
    {
      "question": "Co można robić z dziećmi?",
      "answers": [
        {
          "label": "Bawić",
          "pts": 6,
          "aliases": [
            "bawić"
          ]
        },
        {
          "label": "Czytać",
          "pts": 4,
          "aliases": [
            "czytać"
          ]
        },
        {
          "label": "Rysować",
          "pts": 2,
          "aliases": [
            "rysować"
          ]
        },
        {
          "label": "Spacerować",
          "pts": 1,
          "aliases": [
            "spacerować"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią, gdy wygrają dużo pieniędzy?",
      "answers": [
        {
          "label": "Podróżują",
          "pts": 6,
          "aliases": [
            "podróżują"
          ]
        },
        {
          "label": "Kupują",
          "pts": 4,
          "aliases": [
            "kupują"
          ]
        },
        {
          "label": "Oszczędzają",
          "pts": 2,
          "aliases": [
            "oszczędzają"
          ]
        },
        {
          "label": "Świętują",
          "pts": 1,
          "aliases": [
            "świętują"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w portfelu?",
      "answers": [
        {
          "label": "Gotówka",
          "pts": 6,
          "aliases": [
            "gotówka"
          ]
        },
        {
          "label": "Karta",
          "pts": 4,
          "aliases": [
            "karta"
          ]
        },
        {
          "label": "Dowód",
          "pts": 2,
          "aliases": [
            "dowód"
          ]
        },
        {
          "label": "Paragon",
          "pts": 1,
          "aliases": [
            "paragon"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie robią przed wyjściem z domu?",
      "answers": [
        {
          "label": "Ubierają",
          "pts": 6,
          "aliases": [
            "ubierają"
          ]
        },
        {
          "label": "Myją",
          "pts": 4,
          "aliases": [
            "myją"
          ]
        },
        {
          "label": "Sprawdzają",
          "pts": 2,
          "aliases": [
            "sprawdzają"
          ]
        },
        {
          "label": "Zamykają",
          "pts": 1,
          "aliases": [
            "zamykają"
          ]
        }
      ]
    },
    {
      "question": "Co można kupić w aptece?",
      "answers": [
        {
          "label": "Leki",
          "pts": 6,
          "aliases": [
            "leki"
          ]
        },
        {
          "label": "Witaminy",
          "pts": 4,
          "aliases": [
            "witaminy"
          ]
        },
        {
          "label": "Plastry",
          "pts": 2,
          "aliases": [
            "plastry"
          ]
        },
        {
          "label": "Syrop",
          "pts": 1,
          "aliases": [
            "syrop"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w kuchni?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w kuchni?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w kuchni?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w kuchni?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w kuchni?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na imprezie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na imprezie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na imprezie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na imprezie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na imprezie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w samochodzie?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w samochodzie?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w samochodzie?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w samochodzie?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w samochodzie?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w hotelu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w hotelu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w hotelu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w hotelu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w hotelu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w sklepie?",
      "answers": [
        {
          "label": "Kasa",
          "pts": 6,
          "aliases": [
            "kasa"
          ]
        },
        {
          "label": "Koszyk",
          "pts": 4,
          "aliases": [
            "koszyk"
          ]
        },
        {
          "label": "Klient",
          "pts": 2,
          "aliases": [
            "klient"
          ]
        },
        {
          "label": "Towar",
          "pts": 1,
          "aliases": [
            "towar"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w sklepie?",
      "answers": [
        {
          "label": "Kasa",
          "pts": 6,
          "aliases": [
            "kasa"
          ]
        },
        {
          "label": "Koszyk",
          "pts": 4,
          "aliases": [
            "koszyk"
          ]
        },
        {
          "label": "Klient",
          "pts": 2,
          "aliases": [
            "klient"
          ]
        },
        {
          "label": "Towar",
          "pts": 1,
          "aliases": [
            "towar"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w sklepie?",
      "answers": [
        {
          "label": "Kasa",
          "pts": 6,
          "aliases": [
            "kasa"
          ]
        },
        {
          "label": "Koszyk",
          "pts": 4,
          "aliases": [
            "koszyk"
          ]
        },
        {
          "label": "Klient",
          "pts": 2,
          "aliases": [
            "klient"
          ]
        },
        {
          "label": "Towar",
          "pts": 1,
          "aliases": [
            "towar"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w sklepie?",
      "answers": [
        {
          "label": "Kasa",
          "pts": 6,
          "aliases": [
            "kasa"
          ]
        },
        {
          "label": "Koszyk",
          "pts": 4,
          "aliases": [
            "koszyk"
          ]
        },
        {
          "label": "Klient",
          "pts": 2,
          "aliases": [
            "klient"
          ]
        },
        {
          "label": "Towar",
          "pts": 1,
          "aliases": [
            "towar"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w sklepie?",
      "answers": [
        {
          "label": "Kasa",
          "pts": 6,
          "aliases": [
            "kasa"
          ]
        },
        {
          "label": "Koszyk",
          "pts": 4,
          "aliases": [
            "koszyk"
          ]
        },
        {
          "label": "Klient",
          "pts": 2,
          "aliases": [
            "klient"
          ]
        },
        {
          "label": "Towar",
          "pts": 1,
          "aliases": [
            "towar"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w ogrodzie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w ogrodzie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w ogrodzie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w ogrodzie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w ogrodzie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w szpitalu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w szpitalu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w szpitalu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w szpitalu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w szpitalu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na lotnisku?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na lotnisku?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na lotnisku?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na lotnisku?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na lotnisku?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w przedszkolu?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w przedszkolu?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w przedszkolu?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w przedszkolu?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w przedszkolu?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na weselu?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na weselu?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na weselu?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na weselu?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na weselu?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w kinie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w kinie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w kinie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w kinie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w kinie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na siłowni?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na siłowni?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na siłowni?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na siłowni?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na siłowni?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w restauracji?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w restauracji?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w restauracji?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w restauracji?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w restauracji?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na stacji?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na stacji?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na stacji?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na stacji?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na stacji?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w autobusie?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w autobusie?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w autobusie?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w autobusie?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w autobusie?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w pociągu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w pociągu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w pociągu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w pociągu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w pociągu?",
      "answers": [
        {
          "label": "Bagaż",
          "pts": 6,
          "aliases": [
            "bagaż"
          ]
        },
        {
          "label": "Bilet",
          "pts": 4,
          "aliases": [
            "bilet"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Walizka",
          "pts": 1,
          "aliases": [
            "walizka"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w łóżku?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w łóżku?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w łóżku?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w łóżku?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w łóżku?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w plecaku?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w plecaku?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w plecaku?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w plecaku?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w plecaku?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w pracy?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w pracy?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w pracy?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w pracy?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w pracy?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na działce?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na działce?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na działce?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na działce?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na działce?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w łazience?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w łazience?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w łazience?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w łazience?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w salonie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w salonie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w salonie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w salonie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w salonie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na plaży?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na plaży?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na plaży?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na plaży?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na plaży?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w górach?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w górach?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w górach?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w górach?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w górach?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w lesie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w lesie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w lesie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w lesie?",
      "answers": [
        {
          "label": "Woda",
          "pts": 6,
          "aliases": [
            "woda"
          ]
        },
        {
          "label": "Ręcznik",
          "pts": 4,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Drzewo",
          "pts": 2,
          "aliases": [
            "drzewo"
          ]
        },
        {
          "label": "Piasek",
          "pts": 1,
          "aliases": [
            "piasek"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na stadionie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na stadionie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na stadionie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na stadionie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na stadionie?",
      "answers": [
        {
          "label": "Muzyka",
          "pts": 6,
          "aliases": [
            "muzyka"
          ]
        },
        {
          "label": "Ludzie",
          "pts": 4,
          "aliases": [
            "ludzie"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Zabawa",
          "pts": 1,
          "aliases": [
            "zabawa"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w biurze?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w biurze?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w biurze?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w biurze?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w biurze?",
      "answers": [
        {
          "label": "Długopis",
          "pts": 6,
          "aliases": [
            "długopis"
          ]
        },
        {
          "label": "Zeszyt",
          "pts": 4,
          "aliases": [
            "zeszyt"
          ]
        },
        {
          "label": "Laptop",
          "pts": 2,
          "aliases": [
            "laptop"
          ]
        },
        {
          "label": "Krzesło",
          "pts": 1,
          "aliases": [
            "krzesło"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w piwnicy?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w piwnicy?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w piwnicy?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w piwnicy?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w piwnicy?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią na strychu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na strychu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem na strychu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć na strychu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać na strychu?",
      "answers": [
        {
          "label": "Telefon",
          "pts": 6,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Pieniądze",
          "pts": 4,
          "aliases": [
            "pieniądze"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 2,
          "aliases": [
            "jedzenie"
          ]
        },
        {
          "label": "Klucze",
          "pts": 1,
          "aliases": [
            "klucze"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w garażu?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w garażu?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w garażu?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w garażu?",
      "answers": [
        {
          "label": "Klucze",
          "pts": 6,
          "aliases": [
            "klucze"
          ]
        },
        {
          "label": "Opony",
          "pts": 4,
          "aliases": [
            "opony"
          ]
        },
        {
          "label": "Paliwo",
          "pts": 2,
          "aliases": [
            "paliwo"
          ]
        },
        {
          "label": "Telefon",
          "pts": 1,
          "aliases": [
            "telefon"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w szafie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć w szafie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w szafie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w szafie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej słychać w szafie?",
      "answers": [
        {
          "label": "Ręcznik",
          "pts": 6,
          "aliases": [
            "ręcznik"
          ]
        },
        {
          "label": "Poduszka",
          "pts": 4,
          "aliases": [
            "poduszka"
          ]
        },
        {
          "label": "Mydło",
          "pts": 2,
          "aliases": [
            "mydło"
          ]
        },
        {
          "label": "Ubrania",
          "pts": 1,
          "aliases": [
            "ubrania"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w lodówce?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Jakie rzeczy kojarzą ci się z pobytem w lodówce?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co może się zepsuć w lodówce?",
      "answers": [
        {
          "label": "Garnek",
          "pts": 6,
          "aliases": [
            "garnek"
          ]
        },
        {
          "label": "Nóż",
          "pts": 4,
          "aliases": [
            "nóż"
          ]
        },
        {
          "label": "Talerz",
          "pts": 2,
          "aliases": [
            "talerz"
          ]
        },
        {
          "label": "Jedzenie",
          "pts": 1,
          "aliases": [
            "jedzenie"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie najczęściej robią w sobotni wieczór?",
      "answers": [
        {
          "label": "Impreza",
          "pts": 6,
          "aliases": [
            "impreza"
          ]
        },
        {
          "label": "Film",
          "pts": 4,
          "aliases": [
            "film"
          ]
        },
        {
          "label": "Kolacja",
          "pts": 2,
          "aliases": [
            "kolacja"
          ]
        },
        {
          "label": "Spacer",
          "pts": 1,
          "aliases": [
            "spacer"
          ]
        }
      ]
    },
    {
      "question": "Co można znaleźć na biwaku?",
      "answers": [
        {
          "label": "Namiot",
          "pts": 6,
          "aliases": [
            "namiot"
          ]
        },
        {
          "label": "Latarka",
          "pts": 4,
          "aliases": [
            "latarka"
          ]
        },
        {
          "label": "Śpiwór",
          "pts": 2,
          "aliases": [
            "śpiwór"
          ]
        },
        {
          "label": "Ognisko",
          "pts": 1,
          "aliases": [
            "ognisko"
          ]
        }
      ]
    },
    {
      "question": "Co ludzie kupują na prezent?",
      "answers": [
        {
          "label": "Kwiaty",
          "pts": 6,
          "aliases": [
            "kwiaty"
          ]
        },
        {
          "label": "Czekolada",
          "pts": 4,
          "aliases": [
            "czekolada"
          ]
        },
        {
          "label": "Perfumy",
          "pts": 2,
          "aliases": [
            "perfumy"
          ]
        },
        {
          "label": "Zabawka",
          "pts": 1,
          "aliases": [
            "zabawka"
          ]
        }
      ]
    },
    {
      "question": "Co najczęściej stoi przy łóżku?",
      "answers": [
        {
          "label": "Lampka",
          "pts": 6,
          "aliases": [
            "lampka"
          ]
        },
        {
          "label": "Szafka",
          "pts": 4,
          "aliases": [
            "szafka"
          ]
        },
        {
          "label": "Telefon",
          "pts": 2,
          "aliases": [
            "telefon"
          ]
        },
        {
          "label": "Budzik",
          "pts": 1,
          "aliases": [
            "budzik"
          ]
        }
      ]
    }
  ],
  "bomb": [
    {
      "phrase": "Latający krawat"
    },
    {
      "phrase": "Śpiewający toster"
    },
    {
      "phrase": "Tańcząca skarpeta"
    },
    {
      "phrase": "Pijana parówka"
    },
    {
      "phrase": "Obrażony dzwonek"
    },
    {
      "phrase": "Zakochane grabie"
    },
    {
      "phrase": "Wściekła poduszka"
    },
    {
      "phrase": "Zaspany joystick"
    },
    {
      "phrase": "Kosmiczna perkusja"
    },
    {
      "phrase": "Różowy wąs"
    },
    {
      "phrase": "Złota nerka"
    },
    {
      "phrase": "Fioletowy bąbel"
    },
    {
      "phrase": "Nieśmiała soczewica"
    },
    {
      "phrase": "Obłąkana limonka"
    },
    {
      "phrase": "Elegancka beza"
    },
    {
      "phrase": "Łyse kakao"
    },
    {
      "phrase": "Puszysta miodówka"
    },
    {
      "phrase": "Dramatyczna papryczka"
    },
    {
      "phrase": "Wstydliwe kadzidło"
    },
    {
      "phrase": "Zazdrosne ukulele"
    },
    {
      "phrase": "Magiczny kotlet"
    },
    {
      "phrase": "Niebezpieczne placki"
    },
    {
      "phrase": "Zwariowany chrzan"
    },
    {
      "phrase": "Roztańczony faworek"
    },
    {
      "phrase": "Roztrzepany kabanosik"
    },
    {
      "phrase": "Nadmuchana kałamarnica"
    },
    {
      "phrase": "Kapiący probiotyk"
    },
    {
      "phrase": "Śmierdzący magnez"
    },
    {
      "phrase": "Gadatliwy koncentrat"
    },
    {
      "phrase": "Tajemniczy mangan"
    },
    {
      "phrase": "Królewski pluton"
    },
    {
      "phrase": "Podziemny sód"
    },
    {
      "phrase": "Ogromny holm"
    },
    {
      "phrase": "Miniaturowy nikiel"
    },
    {
      "phrase": "Pikantny tor"
    },
    {
      "phrase": "Lepki hass"
    },
    {
      "phrase": "Miękki gołąb"
    },
    {
      "phrase": "Twardy krokodyl"
    },
    {
      "phrase": "Szalony półmisek"
    },
    {
      "phrase": "Dostojny homar"
    },
    {
      "phrase": "Bezczelny blender"
    },
    {
      "phrase": "Zbuntowana łyżka"
    },
    {
      "phrase": "Przerażona kredka"
    },
    {
      "phrase": "Zadowolona ładowarka"
    },
    {
      "phrase": "Rozmarzony flet"
    },
    {
      "phrase": "Złowroga rękawica"
    },
    {
      "phrase": "Wesoły bidon"
    },
    {
      "phrase": "Smutny meteor"
    },
    {
      "phrase": "Obcisły brokuł"
    },
    {
      "phrase": "Pokręcona wiśnia"
    },
    {
      "phrase": "Latające winogrono"
    },
    {
      "phrase": "Śpiewająca trufla"
    },
    {
      "phrase": "Tańczący gin"
    },
    {
      "phrase": "Pijany korkociąg"
    },
    {
      "phrase": "Obrażony serwetnik"
    },
    {
      "phrase": "Zakochane dudy"
    },
    {
      "phrase": "Wściekłe pikolo"
    },
    {
      "phrase": "Zaspane pierogi"
    },
    {
      "phrase": "Kosmiczny falafel"
    },
    {
      "phrase": "Różowe smoothie"
    },
    {
      "phrase": "Złota kanapka"
    },
    {
      "phrase": "Fioletowy homar"
    },
    {
      "phrase": "Nieśmiały kombu"
    },
    {
      "phrase": "Obłąkana kofeina"
    },
    {
      "phrase": "Elegancka bcaa"
    },
    {
      "phrase": "Łysy kwas"
    },
    {
      "phrase": "Puszysty wanad"
    },
    {
      "phrase": "Dramatyczny fosfor"
    },
    {
      "phrase": "Wstydliwy lantan"
    },
    {
      "phrase": "Zazdrosny chrom"
    },
    {
      "phrase": "Magiczny bizmut"
    },
    {
      "phrase": "Niebezpieczny nobel"
    },
    {
      "phrase": "Zwariowany naleśnik"
    },
    {
      "phrase": "Roztańczony grzejnik"
    },
    {
      "phrase": "Roztrzepana kapusta"
    },
    {
      "phrase": "Nadmuchany królik"
    },
    {
      "phrase": "Kapiący kisiel"
    },
    {
      "phrase": "Śmierdzący wałek"
    },
    {
      "phrase": "Gadatliwa pocztówka"
    },
    {
      "phrase": "Tajemnicza zasłona"
    },
    {
      "phrase": "Królewski robot"
    },
    {
      "phrase": "Podziemna słuchawka"
    },
    {
      "phrase": "Ogromne okulary"
    },
    {
      "phrase": "Miniaturowy łańcuch"
    },
    {
      "phrase": "Pikantny paproć"
    },
    {
      "phrase": "Lepki kasztan"
    },
    {
      "phrase": "Miękki granat"
    },
    {
      "phrase": "Twardy wafelek"
    },
    {
      "phrase": "Szalone piwo"
    },
    {
      "phrase": "Dostojne negroni"
    },
    {
      "phrase": "Bezczelny kardamon"
    },
    {
      "phrase": "Zbuntowana grzechotka"
    },
    {
      "phrase": "Przerażony puzon"
    },
    {
      "phrase": "Zadowolony barszcz"
    },
    {
      "phrase": "Rozmarzony hotdog"
    },
    {
      "phrase": "Złowrogi kisiel"
    },
    {
      "phrase": "Wesoły obwarzanek"
    },
    {
      "phrase": "Smutny ogonek"
    },
    {
      "phrase": "Obcisły kawior"
    },
    {
      "phrase": "Pokręcony suplement"
    },
    {
      "phrase": "Latający sód"
    },
    {
      "phrase": "Śpiewający retinol"
    },
    {
      "phrase": "Tańcząca siarka"
    },
    {
      "phrase": "Pijany hel"
    },
    {
      "phrase": "Obrażony wapń"
    },
    {
      "phrase": "Zakochany tytan"
    },
    {
      "phrase": "Wściekły rtęć"
    },
    {
      "phrase": "Zaspany kiur"
    },
    {
      "phrase": "Kosmiczny flerow"
    },
    {
      "phrase": "Różowy banan"
    },
    {
      "phrase": "Złoty kaktus"
    },
    {
      "phrase": "Fioletowa pierzyna"
    },
    {
      "phrase": "Nieśmiały baleron"
    },
    {
      "phrase": "Obłąkana klamka"
    },
    {
      "phrase": "Elegancka konewka"
    },
    {
      "phrase": "Łysy segregator"
    },
    {
      "phrase": "Puszysty monitor"
    },
    {
      "phrase": "Dramatyczna gitara"
    },
    {
      "phrase": "Wstydliwa peruka"
    },
    {
      "phrase": "Zazdrosna saszetka"
    },
    {
      "phrase": "Magiczne tornado"
    },
    {
      "phrase": "Niebezpieczny groch"
    },
    {
      "phrase": "Zwariowana cytryna"
    },
    {
      "phrase": "Roztańczona chałwa"
    },
    {
      "phrase": "Roztrzepana oranżada"
    },
    {
      "phrase": "Nadmuchany cydr"
    },
    {
      "phrase": "Kapiący ogóreczek"
    },
    {
      "phrase": "Śmierdzący znicz"
    },
    {
      "phrase": "Gadatliwa bałałajka"
    },
    {
      "phrase": "Tajemniczy gong"
    },
    {
      "phrase": "Królewski racuch"
    },
    {
      "phrase": "Podziemna musztarda"
    },
    {
      "phrase": "Ogromny pączek"
    },
    {
      "phrase": "Miniaturowa kiełbaska"
    },
    {
      "phrase": "Pikantny przegrzebek"
    },
    {
      "phrase": "Lepki kolagen"
    },
    {
      "phrase": "Miękka melatonina"
    },
    {
      "phrase": "Twardy izolat"
    },
    {
      "phrase": "Szalony miedź"
    },
    {
      "phrase": "Dostojny uran"
    },
    {
      "phrase": "Bezczelny lit"
    },
    {
      "phrase": "Zbuntowany terb"
    },
    {
      "phrase": "Przerażony kobalt"
    },
    {
      "phrase": "Zadowolony aktyn"
    },
    {
      "phrase": "Rozmarzony boh"
    },
    {
      "phrase": "Złowrogie kapcie"
    },
    {
      "phrase": "Wesoły korniszon"
    },
    {
      "phrase": "Smutny talerz"
    },
    {
      "phrase": "Obcisły indyk"
    },
    {
      "phrase": "Pokręcony mikser"
    },
    {
      "phrase": "Latająca tarka"
    },
    {
      "phrase": "Śpiewający piórnik"
    },
    {
      "phrase": "Tańcząca bateria"
    },
    {
      "phrase": "Pijana trąbka"
    },
    {
      "phrase": "Obrażona peleryna"
    },
    {
      "phrase": "Zakochany termos"
    },
    {
      "phrase": "Wściekła rakieta"
    },
    {
      "phrase": "Zaspany kalafior"
    },
    {
      "phrase": "Kosmiczna jagoda"
    },
    {
      "phrase": "Różowy arbuz"
    },
    {
      "phrase": "Złota pralina"
    },
    {
      "phrase": "Fioletowy rum"
    },
    {
      "phrase": "Nieśmiała karafka"
    },
    {
      "phrase": "Obłąkany miodownik"
    },
    {
      "phrase": "Elegancka fujarka"
    },
    {
      "phrase": "Łysy flet"
    },
    {
      "phrase": "Puszyste gołąbki"
    },
    {
      "phrase": "Dramatyczny nachos"
    },
    {
      "phrase": "Wstydliwe shake"
    },
    {
      "phrase": "Zazdrosna grzanka"
    },
    {
      "phrase": "Magiczna ośmiornica"
    },
    {
      "phrase": "Niebezpieczne wakame"
    },
    {
      "phrase": "Zwariowany energetyk"
    },
    {
      "phrase": "Roztańczona epa"
    },
    {
      "phrase": "Roztrzepana kobalamina"
    },
    {
      "phrase": "Nadmuchany kobalt"
    },
    {
      "phrase": "Kapiąca siarka"
    },
    {
      "phrase": "Śmierdzący itr"
    },
    {
      "phrase": "Gadatliwy tantal"
    },
    {
      "phrase": "Tajemniczy ołów"
    },
    {
      "phrase": "Królewski mendelew"
    },
    {
      "phrase": "Podziemny parasol"
    },
    {
      "phrase": "Ogromny fotel"
    },
    {
      "phrase": "Miniaturowy majonez"
    },
    {
      "phrase": "Pikantny burak"
    },
    {
      "phrase": "Lepki kompot"
    },
    {
      "phrase": "Miękki grzebień"
    },
    {
      "phrase": "Twarda koperta"
    },
    {
      "phrase": "Szalona firanka"
    },
    {
      "phrase": "Dostojny dron"
    },
    {
      "phrase": "Bezczelny głośnik"
    },
    {
      "phrase": "Zbuntowana proteza"
    },
    {
      "phrase": "Przerażona kłódka"
    },
    {
      "phrase": "Zadowolony paznokieć"
    },
    {
      "phrase": "Rozmarzona pistacja"
    },
    {
      "phrase": "Złowrogie awokado"
    },
    {
      "phrase": "Wesołe brownie"
    },
    {
      "phrase": "Smutna yerba"
    },
    {
      "phrase": "Obcisłe martini"
    },
    {
      "phrase": "Pokręcona wanilia"
    }
  ]
};

const EXPECTED_COUNTS = { marilyn: 400, spy: 120, spyQuestions: 200, gra_na_p: 400, rewolwer: 400, "9_5s": 200, ankietowani: 200, bomb: 200 };
for (const [poolName, expected] of Object.entries(EXPECTED_COUNTS)) {
  if (!Array.isArray(DECK[poolName]) || DECK[poolName].length !== expected) {
    throw new Error(`Nieprawidłowa pula ${poolName}: oczekiwano ${expected}, otrzymano ${DECK[poolName]?.length ?? 0}`);
  }
}
