/* kocik's arcade - ALL-IN-ONE arcade.js (generated, do not edit by hand) */
"use strict";

/* ==== i18n.js ==== */
/* ============================================================
   kocik's arcade — translations (EN / PL)
   ============================================================ */

var I18N = {
  en: {
    pointsLabel: "Your points",
    backMenu: "Back to menu",
    playAgain: "Play again",
    points: "points",
    dailyBonus: "Daily bonus: +50 points! (comes back tomorrow - no gambling)",
    freeEarners: "no points? games 1, 2, 4, 5, 7, 8, 9 and 12-19 pay prizes - you can't lose + 50 a day",
    notEnough: "Not enough points - you need",
    morePts: "more.",
    purchasedMsg: "Purchased:",
    alreadyOwnedMsg: "You already own:",
    prizeWon: "Prize: {n} points!",
    prizeWord: "prize",
    correctShort: "Correct!",

    guessName: "Guess the Number",
    guessDesc: "find my secret number - free prizes",
    thinkingLbl: "I'm thinking of a number between",
    thinkingLbl2: "and",
    guessBtn: "Guess",
    guessInPh: "Your number",
    guessWin: "Correct! It was {n}!",
    guessOut: "Out of attempts! The number was {n}.",
    guessLow: "Too low!",
    guessHigh: "Too high!",
    guessLowWarm: "Too low! Getting warm!",
    guessHighWarm: "Too high! Getting warm!",
    attemptLbl: "Attempt",

    tttName: "Tic-Tac-Toe",
    tttDesc: "beat the computer AI (3 levels)",
    tttEasySub: "computer plays mostly random",
    tttMedSub: "computer wins and blocks",
    tttHardSub: "computer plays perfectly",
    tttIntro: "You are X, the computer is O. Pick a square.",
    tttThinking: "Computer is thinking...",
    tttTaken: "That square is taken.",

    rpsName: "Rock Paper Scissors",
    rpsDesc: "bet points, first to 3",
    rpsRule: "First to 3 round wins takes the match!",
    rpsRock: "Rock",
    rpsPaper: "Paper",
    rpsScissors: "Scissors",
    rpsYouPlayed: "You: {a}, computer: {b}.",
    rpsTie: "Round tie.",
    rpsRoundYou: "You win the round!",
    rpsRoundCpu: "Computer wins the round!",
    rpsScore: "Score: you {a} - {b} computer",
    rpsMatchYou: "You win the match {a}-{b}!",
    rpsMatchCpu: "Computer wins the match {a}-{b}.",
    betLbl: "Bet points (0 = no stakes)",
    startBtn: "Start",
    freeNote: "(You have no points - playing for free, no stakes.)",
    stakeSet: "Stake: {n} points - win the match to double it!",
    stakeDouble: "Your stake doubles: +{n} points (profit {p}).",
    stakeLost: "You lose your stake: {n} points.",

    hangName: "Hangman",
    hangDesc: "guess the word",
    hangRule: "6 wrong letters and you lose.",
    hangHelmetNote: "(Hangman Helmet equipped: your first miss will be absorbed.)",
    hangHelmetUsed: "No {l} in the word - but your helmet absorbs that miss!",
    hangNoLetter: "No {l} in the word!",
    hangLeft: "Wrong guesses left:",
    hangWord: "Word:",
    hangTried: "Tried:",
    hangWin: "You solved it! The word was {w}.",
    hangLose: "Out of guesses! The word was {w}.",
    hangAlready: "Letter {l} already picked.",

    memName: "Memory Match",
    memDesc: "find the 8 pairs",
    memTitle: "MEMORY - find all 8 pairs",
    memMoves: "moves:",
    memMatch: "Match! ({s})",
    memNoMatch: "No match: {a} was {s1}, {b} was {s2}.",
    memWin: "All pairs found in {n} moves!",

    hiloName: "Higher or Lower",
    hiloDesc: "card streaks + bets",
    hiloRule: "Cash out any time - or risk your stake!",
    hiloStake: "Stake: {n} points is in the pot.",
    hiloCurrent: "Current card:",
    hiloNext: "Next card:",
    hiloH: "Higher",
    hiloL: "Lower",
    hiloCorrect: "Correct! Streak: {n}",
    hiloPush: "Same value - push! Streak stays at {n}.",
    hiloWrong: "Wrong! Your final streak was {n}.",
    hiloCashNow: "Cash out now: {n} points",
    hiloCashBtn: "Cash out",
    hiloKeep: "Keep going",
    hiloCashed: "You cash out: +{n} points (stake back + {p} profit).",
    hiloFinish: "You finish with a streak of {n}.",
    ace: "Ace",
    jack: "Jack",
    queen: "Queen",
    king: "King",

    mathName: "Math Quiz",
    mathDesc: "10 questions, 4 levels",
    mathEasy: "Easy - small sums & subtraction",
    mathMed: "Medium - times tables & bigger numbers",
    mathHard: "Hard - big multiplications & division",
    mathExpert: "Expert - huge multiplications & divisions",
    mathPer: "+{n} per correct",
    mathQ: "Question {a} of {b}:",
    mathCorrect: "Correct!",
    mathWrong: "Wrong - the answer was {n}.",
    mathScore: "Final score: {a}/{b}",
    mathMissed: "Ones you missed:",
    mathPerfect: "Perfect score - all 10!",
    mathAnswer: "Answer",
    mathGo: "Check",

    minesName: "Minesweeper",
    minesDesc: "clear the minefield",
    minesEasy: "Easy - 6x6, 5 mines",
    minesMed: "Medium - 8x8, 10 mines",
    minesHard: "Hard - 10x10, 20 mines",
    minesFlag: "Flag mode",
    minesHelp: "Left-click: reveal / Right-click: flag (or flag mode)",
    minesBoom: "Boom! You hit a mine. Game over.",
    minesWin: "Board cleared - you win!",
    minesNew: "New game",

    bjName: "Blackjack",
    bjDesc: "get close to 21, bet points",
    bjRule: "Win pays 1:1, blackjack 2:1, push = stake back.",
    bjHit: "Hit",
    bjStand: "Stand",
    bjDealer: "Dealer",
    bjYou: "You",
    bjHole: "and one face-down card",
    bjTurn: "Dealer turns over:",
    bjHits: "Dealer hits:",
    bjBustYou: "You busted!",
    bjBustDeal: "Dealer busted!",
    bjFinal: "Final: you {a} vs dealer {b}.",
    bjPush: "Push - stake returned.",
    bjPushFree: "Push - it's a tie.",
    bjNatural: "BLACKJACK!",
    bjNaturalBoth: "Dealer has blackjack too - push!",
    bjWinFree: "You win!",
    bjLoseFree: "Dealer wins.",
    bjNaturalPay: "Blackjack pays 2:1 - you gain {n} points!",
    bjWinPay: "You win +{n} points!",
    bjLoseStake: "You lose your stake: {n} points.",
    bjRecord: "Record: {a} wins, {b} losses",
    bjAgain: "Play another hand?",
    bjStake: "Stake: {n} points.",
    bjDeal: "Deal",

    rltName: "Roulette",
    rltDesc: "red/black 1:1, number 35:1",
    rltRule: "Red and black pay 1:1. Green (0) and numbers pay 35:1.",
    rltNoPts: "No points to bet - earn some in a free game first!",
    rltRed: "Red",
    rltBlack: "Black",
    rltGreen: "Green (0)",
    rltNumber: "Number",
    rltPick: "Pick your number:",
    rltStake: "Stake",
    rltSpin: "SPIN!",
    rltOn: "You put {n} points on: {x}.",
    rltSpinning: "The wheel spins...",
    rltWinEven: "{x} pays 1:1 - you win {n} points!",
    rltJackpot: "35:1 - JACKPOT! You win {n} points!",
    rltLose: "No luck - {n} points gone.",
    rltAgain: "Spin again?",
    rltLeave: "Leave the table",
    rltBroke: "You're out of points! Earn more in the free games.",

    shopName: "Point Shop",
    shopDesc: "spend your points",
    shopYour: "Your points:",
    shopOwned: "OWNED",
    shopBuy: "Buy",
    itmGuess: "Extra Guess",
    itmHelmet: "Hangman Helmet",
    itmBanner: "Golden Banner",
    itmClover: "Lucky Clover",
    itmGuessD: "Guess the Number: +2 attempts every game",
    itmHelmetD: "Hangman: your first miss is absorbed",
    itmBannerD: "Golden banner lights up every screen (cosmetic)",
    itmCloverD: "+10% on every prize you win"
  },

  pl: {
    pointsLabel: "Twoje punkty",
    backMenu: "Powrót do menu",
    playAgain: "Zagraj ponownie",
    points: "punktów",
    dailyBonus: "Dzienny bonus: +50 punktów! (wróci jutro - bez hazardu)",
    freeEarners: "nie masz punktów? gry 1, 2, 4, 5, 7, 8, 9 i 12-19 płacą - nie możesz przegrać + 50 dziennie",
    notEnough: "Za mało punktów - brakuje",
    morePts: "więcej.",
    purchasedMsg: "Kupiono:",
    alreadyOwnedMsg: "Już posiadasz:",
    prizeWon: "Nagroda: {n} punktów!",
    prizeWord: "nagroda",
    correctShort: "Poprawnie!",

    guessName: "Zgadnij Liczbę",
    guessDesc: "znajdź moją liczbę - darmowe nagrody",
    thinkingLbl: "Myślę o liczbie między",
    thinkingLbl2: "a",
    guessBtn: "Zgadnij",
    guessInPh: "Twoja liczba",
    guessWin: "Poprawnie! To było {n}!",
    guessOut: "Koniec prób! Liczba to {n}.",
    guessLow: "Za mało!",
    guessHigh: "Za dużo!",
    guessLowWarm: "Za mało! Robi się ciepło!",
    guessHighWarm: "Za dużo! Robi się ciepło!",
    attemptLbl: "Próba",

    tttName: "Kółko i Krzyżyk",
    tttDesc: "pokonaj komputer (3 poziomy)",
    tttEasySub: "komputer gra głównie losowo",
    tttMedSub: "komputer wygrywa i blokuje",
    tttHardSub: "komputer gra perfekcyjnie",
    tttIntro: "Jesteś krzyżykiem (X), komputer to kółko (O). Wybierz pole.",
    tttThinking: "Komputer myśli...",
    tttTaken: "To pole jest zajęte.",

    rpsName: "Kamień, Papier, Nożyce",
    rpsDesc: "zakłady, pierwszy do 3",
    rpsRule: "Pierwszy do 3 wygranych rund wygrywa mecz!",
    rpsRock: "Kamień",
    rpsPaper: "Papier",
    rpsScissors: "Nożyce",
    rpsYouPlayed: "Ty: {a}, komputer: {b}.",
    rpsTie: "Runda remisowa.",
    rpsRoundYou: "Wygrywasz rundę!",
    rpsRoundCpu: "Komputer wygrywa rundę!",
    rpsScore: "Wynik: ty {a} : {b} komputer",
    rpsMatchYou: "Wygrywasz mecz {a} - {b}!",
    rpsMatchCpu: "Komputer wygrywa mecz {a} - {b}.",
    betLbl: "Zakład w punktach (0 = bez stawki)",
    startBtn: "Zaczynaj",
    freeNote: "(Nie masz punktów - grasz za darmo, bez stawki.)",
    stakeSet: "Stawka: {n} punktów - wygraj mecz i podwoisz ją!",
    stakeDouble: "Stawka się podwaja: +{n} punktów (zysk {p}).",
    stakeLost: "Przegrywasz stawkę: {n} punktów.",

    hangName: "Wisielec",
    hangDesc: "odgadnij słowo",
    hangRule: "6 błędnych liter i przegrywasz.",
    hangHelmetNote: "(Hełm wisielca: Twój pierwszy błąd zostanie wchłonięty.)",
    hangHelmetUsed: "Brak litery {l} w słowie - ale hełm wchłania ten błąd!",
    hangNoLetter: "Brak litery {l} w słowie!",
    hangLeft: "Pozostałe błędy:",
    hangWord: "Słowo:",
    hangTried: "Wybrane:",
    hangWin: "Rozwiązałeś! Słowo to {w}.",
    hangLose: "Koniec prób! Słowo to {w}.",
    hangAlready: "Litera {l} już wybrana.",

    memName: "Memory",
    memDesc: "znajdź 8 par",
    memTitle: "MEMORY - znajdź wszystkie 8 par",
    memMoves: "ruchy:",
    memMatch: "Dopasowanie! ({s})",
    memNoMatch: "Brak pary: {a} to {s1}, {b} to {s2}.",
    memWin: "Wszystkie pary znalezione w {n} ruchach!",

    hiloName: "Wyższy czy Niższy",
    hiloDesc: "serie kart + zakłady",
    hiloRule: "Wypłać kiedy chcesz - albo ryzykuj stawkę!",
    hiloStake: "Stawka: {n} punktów leży w puli.",
    hiloCurrent: "Aktualna karta:",
    hiloNext: "Następna karta:",
    hiloH: "Wyższa",
    hiloL: "Niższa",
    hiloCorrect: "Poprawnie! Seria: {n}",
    hiloPush: "Ta sama wartość - push! Seria zostaje: {n}.",
    hiloWrong: "Błąd! Twoja końcowa seria to {n}.",
    hiloCashNow: "Wypłać teraz: {n} punktów",
    hiloCashBtn: "Wypłać",
    hiloKeep: "Kontynuuj",
    hiloCashed: "Wypłacasz: +{n} punktów (stawka + zysk {p}).",
    hiloFinish: "Koniec - Twoja seria to {n}.",
    ace: "As",
    jack: "Walet",
    queen: "Dama",
    king: "Król",

    mathName: "Quiz Matematyczny",
    mathDesc: "10 pytań, 4 poziomy",
    mathEasy: "Łatwy - małe sumy i odejmowanie",
    mathMed: "Średni - tabliczka mnożenia i większe liczby",
    mathHard: "Trudny - duże mnożenia i dzielenia",
    mathExpert: "Ekspert - ogromne mnożenia i dzielenia",
    mathPer: "+{n} za poprawną",
    mathQ: "Pytanie {a} z {b}:",
    mathCorrect: "Poprawnie!",
    mathWrong: "Źle - odpowiedź to {n}.",
    mathScore: "Wynik końcowy: {a}/{b}",
    mathMissed: "Twoje pomyłki:",
    mathPerfect: "Komplet punktów - wszystkie 10!",
    mathAnswer: "Odpowiedź",
    mathGo: "Sprawdź",

    minesName: "Saper",
    minesDesc: "rozbroj pole min",
    minesEasy: "Łatwy - 6x6, 5 min",
    minesMed: "Średni - 8x8, 10 min",
    minesHard: "Trudny - 10x10, 20 min",
    minesFlag: "Tryb flagi",
    minesHelp: "LPM: odsłoń / PPM: flaga (albo tryb flagi)",
    minesBoom: "BUM! Trafiłeś na minę. Koniec gry.",
    minesWin: "Plansza wyczyszczona - wygrywasz!",
    minesNew: "Nowa gra",

    bjName: "Blackjack",
    bjDesc: "zbliż się do 21, zakładaj punkty",
    bjRule: "Wygrana płaci 1:1, blackjack 2:1, push = zwrot stawki.",
    bjHit: "Dobierz",
    bjStand: "Pasa",
    bjDealer: "Krupier",
    bjYou: "Ty",
    bjHole: "oraz jedna zakryta karta",
    bjTurn: "Krupier odkrywa:",
    bjHits: "Krupier dobiera:",
    bjBustYou: "Przekroczyłeś 21!",
    bjBustDeal: "Krupier przekroczył 21!",
    bjFinal: "Finał: ty {a} vs krupier {b}.",
    bjPush: "Push - stawka zwrócona.",
    bjPushFree: "Push - remis.",
    bjNatural: "BLACKJACK!",
    bjNaturalBoth: "Krupier też ma blackjacka - push!",
    bjWinFree: "Wygrywasz!",
    bjLoseFree: "Wygrywa krupier.",
    bjNaturalPay: "Blackjack płaci 2:1 - zyskujesz {n} punktów!",
    bjWinPay: "Wygrywasz +{n} punktów!",
    bjLoseStake: "Przegrywasz stawkę: {n} punktów.",
    bjRecord: "Bilans: {a} wygranych, {b} przegranych",
    bjAgain: "Zagrać jeszcze raz?",
    bjStake: "Stawka: {n} punktów.",
    bjDeal: "Rozdaj",

    rltName: "Ruletka",
    rltDesc: "czerwony/czarny 1:1, liczba 35:1",
    rltRule: "Czerwony i czarny płacą 1:1. Zielony (0) i liczby płacą 35:1.",
    rltNoPts: "Nie masz punktów do zakładów - zarób w darmowej grze!",
    rltRed: "Czerwony",
    rltBlack: "Czarny",
    rltGreen: "Zielony (0)",
    rltNumber: "Liczba",
    rltPick: "Wybierz swoją liczbę:",
    rltStake: "Stawka",
    rltSpin: "KRĘĆ!",
    rltOn: "Postawiono {n} punktów na: {x}.",
    rltSpinning: "Koło się kręci...",
    rltWinEven: "{x} płaci 1:1 - wygrywasz {n} punktów!",
    rltJackpot: "35:1 - JACKPOT! Wygrywasz {n} punktów!",
    rltLose: "Nie tym razem - {n} punktów przepadło.",
    rltAgain: "Kręcić jeszcze raz?",
    rltLeave: "Odejdź od stołu",
    rltBroke: "Skończyły Ci się punkty! Zarabiaj w darmowych grach.",

    shopName: "Sklep Punktowy",
    shopDesc: "wydatkuj swoje punkty",
    shopYour: "Twoje punkty:",
    shopOwned: "KUPIONE",
    shopBuy: "Kup",
    itmGuess: "Dodatkowa Próba",
    itmHelmet: "Hełm Wisielca",
    itmBanner: "Złoty Baner",
    itmClover: "Szczęśliwa Koniczyna",
    itmGuessD: "Zgadnij Liczbę: +2 próby w każdej grze",
    itmHelmetD: "Wisielec: Twój pierwszy błąd zostaje wchłonięty",
    itmBannerD: "Złoty baner rozświetla każdy ekran (kosmetyka)",
    itmCloverD: "+10% do każdej nagrody, którą wygrywasz"
  }
};

/* ---------- extra keys ---------- */
I18N.en.guessEasy = "Easy - 1 to 50, {n} attempts (prize 20)";
I18N.en.guessMed = "Medium - 1 to 100, {n} attempts (prize 50)";
I18N.en.guessHard = "Hard - 1 to 200, {n} attempts (prize 100)";
I18N.en.guessRange = "Type a number between {a} and {b}.";
I18N.en.mathRange = "Type a whole number.";
I18N.en.levelEasy = "Easy";
I18N.en.levelMedium = "Medium";
I18N.en.levelHard = "Hard";
I18N.en.levelExpert = "Expert";
I18N.en.youWin = "You win! Nice job!";
I18N.en.computerWins = "Computer wins!";
I18N.en.drawGame = "It's a draw!";

I18N.pl.guessEasy = "Łatwy - 1 do 50, {n} prób (nagroda 20)";
I18N.pl.guessMed = "Średni - 1 do 100, {n} prób (nagroda 50)";
I18N.pl.guessHard = "Trudny - 1 do 200, {n} prób (nagroda 100)";
I18N.pl.guessRange = "Wpisz liczbę między {a} a {b}.";
I18N.pl.mathRange = "Wpisz liczbę całkowitą.";
I18N.pl.levelEasy = "Łatwy";
I18N.pl.levelMedium = "Średni";
I18N.pl.levelHard = "Trudny";
I18N.pl.levelExpert = "Ekspert";
I18N.pl.youWin = "Wygrywasz! Świetnie!";
I18N.pl.computerWins = "Komputer wygrywa!";
I18N.pl.drawGame = "Remis!";
I18N.en.pongName = "Pong";
I18N.en.pongDesc = "beat the computer paddle";
I18N.pl.pongName = "Pong";
I18N.pl.pongDesc = "pokonaj komputerową rakietę";

I18N.en.siteTitle = "kocik's arcade";
I18N.en.menuTagline = "23 games i made myself - no ads, no tracking :)";
I18N.en.youHave = "You have {n} points";
I18N.en.menuPick = "which one are you playing?";
I18N.pl.siteTitle = "kocik's arcade";
I18N.pl.menuTagline = "23 gier, sam napisałem - bez reklam, bez śledzenia :)";
I18N.pl.youHave = "Masz {n} punktów";
I18N.pl.menuPick = "w ktora grasz?";

I18N.en.mpTag = "+ vs friend";
I18N.en.mpHint = "Play on another PC/Laptop: create a room, share the 4-digit code, they join with JOIN.";
I18N.en.mpCreate = "Create room";
I18N.en.mpJoin = "Join room";
I18N.en.mpRoomLobby = "Room lobby";
I18N.en.mpMatchmaking = "Matchmaking";
I18N.en.mpYourName = "Your name (optional)";
I18N.en.mpEnterCode = "4-digit room code";
I18N.en.mpCreateGo = "Create the room";
I18N.en.mpJoinGo = "Join room";
I18N.en.mpRoomCode = "ROOM CODE";
I18N.en.mpCopyCode = "click the code to copy it";
I18N.en.mpCopied = "Room code copied!";
I18N.en.mpPlayers = "Players";
I18N.en.mpLeave = "Leave room";
I18N.en.mpKick = "Kick";
I18N.en.mpWatch = "Watch";
I18N.en.mpStopWatch = "Stop watching";
I18N.en.mpWatching = "WATCHING:";
I18N.en.mpLobby = "in lobby";
I18N.en.mpInGame = "playing...";
I18N.en.mpWaiting = "Looking for an opponent... (LEAVE to cancel)";
I18N.en.mpNotInRoom = "Create or join a room first!";
I18N.en.mpNotFound = "Room not found or the host is offline.";
I18N.en.mpKicked = "The host removed you from the room.";
I18N.en.mpHostLeft = "The host closed the room.";
I18N.en.mpLost = "Connection lost.";
I18N.en.mpJoined = "{n} joined the room.";
I18N.en.mpOppLeft = "Your opponent left the game.";
I18N.en.mpYourTurn = "Your move!";
I18N.en.mpWaitTurn = "Waiting for the opponent...";
I18N.en.mpYouWin = "You win!";
I18N.en.mpOppWins = "The opponent wins!";
I18N.en.mpDraw = "It's a draw!";
I18N.en.mpGuessRule = "Guess the number 1-100 in 5 tries. First to find it wins!";
I18N.en.mpOppGuess = "Opponent guessed ({n} tries left)";
I18N.en.mpNoNet = "network problem ({e}) - check your internet and refresh :)";
I18N.en.mpBackLobby = "(back in the lobby)";
I18N.en.mpConnecting = "Connecting...";
I18N.pl.mpTag = "+ vs znajomy";
I18N.pl.mpHint = "Graj na innym PC/laptopie: załóż pokój, podaj 4-cyfrowy kod, znajomy dołącza przez DOŁĄCZ.";
I18N.pl.mpCreate = "Załóż pokój";
I18N.pl.mpJoin = "Dołącz do pokoju";
I18N.pl.mpRoomLobby = "Lobby pokoju";
I18N.pl.mpMatchmaking = "Dobieranie graczy";
I18N.pl.mpYourName = "Twoja nazwa (opcjonalnie)";
I18N.pl.mpEnterCode = "4-cyfrowy kod pokoju";
I18N.pl.mpCreateGo = "Utwórz pokój";
I18N.pl.mpJoinGo = "Dołącz";
I18N.pl.mpRoomCode = "KOD POKOJU";
I18N.pl.mpCopyCode = "kliknij kod, aby skopiować";
I18N.pl.mpCopied = "Skopiowano kod pokoju!";
I18N.pl.mpPlayers = "Gracze";
I18N.pl.mpLeave = "Opuść pokój";
I18N.pl.mpKick = "Wyrzuć";
I18N.pl.mpWatch = "Obserwuj";
I18N.pl.mpStopWatch = "Przestań obserwować";
I18N.pl.mpWatching = "OBSERWUJESZ:";
I18N.pl.mpLobby = "w lobby";
I18N.pl.mpInGame = "w grze...";
I18N.pl.mpWaiting = "Szukam przeciwnika... (OPUŚĆ = anuluj)";
I18N.pl.mpNotInRoom = "Najpierw załóż lub dołącz do pokoju!";
I18N.pl.mpNotFound = "Nie znaleziono pokoju lub host jest offline.";
I18N.pl.mpKicked = "Host wyrzucił Cię z pokoju.";
I18N.pl.mpHostLeft = "Host zamknął pokój.";
I18N.pl.mpLost = "Utracono połączenie.";
I18N.pl.mpJoined = "{n} dołączył do pokoju.";
I18N.pl.mpOppLeft = "Twój przeciwnik opuścił grę.";
I18N.pl.mpYourTurn = "Twój ruch!";
I18N.pl.mpWaitTurn = "Czekam na przeciwnika...";
I18N.pl.mpYouWin = "Wygrywasz!";
I18N.pl.mpOppWins = "Wygrywa przeciwnik!";
I18N.pl.mpDraw = "Remis!";
I18N.pl.mpGuessRule = "Zgadnij liczbę 1-100 w 5 próbach. Pierwszy, kto znajdzie, wygrywa!";
I18N.pl.mpOppGuess = "Przeciwnik zgaduje (zostało prób: {n})";
I18N.pl.mpNoNet = "problem z siecią ({e}) - sprawdź internet i odśwież :)";
I18N.pl.mpBackLobby = "(wrócił do lobby)";
I18N.pl.mpConnecting = "Łączenie...";

I18N.en.menuHello = "hi :) i'm kocik - i made these games, probably too many of them";
I18N.pl.menuHello = "cześć :) tu kocik - zrobiłem te gry, chyba ich za dużo";

I18N.en.mpNoLib = "multiplayer library didn't load - refresh the page :(";
I18N.en.mpSlowNet = "still connecting... keep the host's tab open!";
I18N.pl.mpNoLib = "biblioteka multiplayer się nie wczytała - odśwież stronę :(";
I18N.pl.mpSlowNet = "łączenie... nie zamykaj karty hosta!";

I18N.en.c4Name = "Connect Four";
I18N.en.c4Desc = "drop discs, get 4 in a row";
I18N.en.c4Intro = "You are X (white disc), the computer is O. Click a column to drop.";
I18N.en.c4EasySub = "computer plays sloppy";
I18N.en.c4MedSub = "computer wins and blocks";
I18N.en.c4HardSub = "computer plays strong";
I18N.en.c4Full = "That column is full - pick another!";
I18N.en.g2048Name = "2048";
I18N.en.g2048Desc = "slide tiles, merge numbers, reach 2048";
I18N.en.g2048Rule = "arrows / WASD or the buttons. merge two equal tiles!";
I18N.en.g2048Over = "No moves left! Final score: {n}.";
I18N.en.g2048Reached = "YOU REACHED 2048!!! Absolute legend.";
I18N.pl.c4Name = "Czwórki";
I18N.pl.c4Desc = "wrzuć dyski, ustaw 4 w rzędzie";
I18N.pl.c4Intro = "Jesteś X (biały dysk), komputer to O. Kliknij kolumnę.";
I18N.pl.c4EasySub = "komputer gra słabo";
I18N.pl.c4MedSub = "komputer wygrywa i blokuje";
I18N.pl.c4HardSub = "komputer gra mocno";
I18N.pl.c4Full = "Ta kolumna jest pełna - wybierz inną!";
I18N.pl.g2048Name = "2048";
I18N.pl.g2048Desc = "przesuwaj kafelki, łącz liczby, dojdź do 2048";
I18N.pl.g2048Rule = "strzałki / WASD albo przyciski. łącz równe kafelki!";
I18N.pl.g2048Over = "Brak ruchów! Wynik końcowy: {n}.";
I18N.pl.g2048Reached = "DOGODZIŁEŚ DO 2048!!! Legenda.";

I18N.en.codeHint = "hint: a school";
I18N.en.codeOk = "code accepted! secret games unlocked";
I18N.en.codeBad = "nope, that's not it. hint: a school";
I18N.en.rxName = "Reaction Test";
I18N.en.rxDesc = "secret: click when it turns on";
I18N.en.rxRule = "click, wait for the green - then CLICK as fast as you can. under 250ms = 40 points!";
I18N.en.rxStart = "click to start";
I18N.en.rxWait = "wait... don't click!";
I18N.en.rxGo = "CLICK NOW!";
I18N.en.rxEarly = "too soon! click to retry";
I18N.en.rxTime = "Your time: {n} ms";
I18N.en.rxRetry = "click to retry";
I18N.en.diceName = "Dice";
I18N.en.diceDesc = "secret: bet high or low";
I18N.en.diceRule = "bet, pick high (8-12) or low (2-6). rolling a 7 = push, stake comes back.";
I18N.en.diceHigh = "HIGH";
I18N.en.diceLow = "LOW";
I18N.en.diceRoll = "rolled {s}";
I18N.en.dicePush = "push - stake back";
I18N.en.diceWin = "you win {n} points!";
I18N.en.diceLose = "you lose {n} points";
I18N.pl.codeHint = "podpowiedź: szkoła";
I18N.pl.codeOk = "kod przyjęty! tajne gry odblokowane";
I18N.pl.codeBad = "nie to. podpowiedź: szkoła";
I18N.pl.rxName = "Test Reakcji";
I18N.pl.rxDesc = "tajne: kliknij, gdy się zaświeci";
I18N.pl.rxRule = "kliknij, poczekaj na sygnał - potem KLIKNIJ jak najszybciej. poniżej 250ms = 40 punktów!";
I18N.pl.rxStart = "kliknij, aby start";
I18N.pl.rxWait = "czekaj... nie klikaj!";
I18N.pl.rxGo = "KLIKNIJ TERAZ!";
I18N.pl.rxEarly = "za wcześnie! kliknij ponownie";
I18N.pl.rxTime = "Twój czas: {n} ms";
I18N.pl.rxRetry = "kliknij, aby powtórzyć";
I18N.pl.diceName = "Kostki";
I18N.pl.diceDesc = "tajne: zakładaj high albo low";
I18N.pl.diceRule = "zakład, wybierz high (8-12) lub low (2-6). wyrzucone 7 = push, stawka wraca.";
I18N.pl.diceHigh = "HIGH";
I18N.pl.diceLow = "LOW";
I18N.pl.diceRoll = "wyrzucono {s}";
I18N.pl.dicePush = "push - stawka wraca";
I18N.pl.diceWin = "wygrywasz {n} punktów!";
I18N.pl.diceLose = "przegrywasz {n} punktów";

I18N.en.seqName = "Sequence";
I18N.en.seqDesc = "watch the pattern, repeat it";
I18N.en.seqRule = "watch the flashing pattern, then repeat it with the buttons. one wrong move ends the run!";
I18N.en.seqIdle = "press start when ready";
I18N.en.seqWatch = "watch...";
I18N.en.seqTurn = "your turn - repeat it!";
I18N.en.seqRound = "round {n}";
I18N.en.seqFail = "wrong! you survived {n} rounds.";
I18N.en.slotName = "Slots";
I18N.en.slotDesc = "secret: three reels, one lever";
I18N.en.slotRule = "match the reels: three of a kind pays 5x your bet, a pair pays 2x back.";
I18N.en.slotSpin = "PULL THE LEVER";
I18N.en.slotTriple = "THREE OF A KIND!";
I18N.en.slotPair = "a pair!";
I18N.en.slotWin = "+{n} points!";
I18N.en.slotLose = "no match - {n} points gone";
I18N.en.slotFree = "(free play - no prize)";
I18N.en.dodName = "Double or Nothing";
I18N.en.dodDesc = "secret: call the coin, cash out big";
I18N.en.dodRule = "call the coin right and your pot doubles. one wrong call = you lose it all. cash out any time, max 8 flips!";
I18N.en.dodHeads = "HEADS";
I18N.en.dodTails = "TAILS";
I18N.en.dodPot = "pot: {n}";
I18N.en.dodRound = "flip {n} of 8";
I18N.en.dodResult = "{s}! pot is now {n}!";
I18N.en.dodBusted = "{s}... busted! you lose {n}";
I18N.en.dodCash = "cash out {n}";
I18N.en.dodCashed = "cashed out {n} points!";
I18N.en.dodMax = "8 straight calls - maxed out! you take {n}!";
I18N.en.typeName = "Typing Speed";
I18N.en.typeDesc = "secret: type this, fast";
I18N.en.typeRule = "type the line exactly as shown. 45+ words per minute = 60 points!";
I18N.en.typePlaceholder = "start typing here...";
I18N.en.typeResult = "{n} WPM in {s} seconds!";
I18N.pl.seqName = "Sekwencja";
I18N.pl.seqDesc = "powtórz migający wzór";
I18N.pl.seqRule = "oglądaj migający wzór, potem powtórz go przyciskami. jeden błąd i koniec!";
I18N.pl.seqIdle = "naciśnij start kiedy gotowy";
I18N.pl.seqWatch = "oglądaj...";
I18N.pl.seqTurn = "twój ruch - powtórz!";
I18N.pl.seqRound = "runda {n}";
I18N.pl.seqFail = "błąd! przeżyłeś {n} rund.";
I18N.pl.slotName = "Automat";
I18N.pl.slotDesc = "tajne: trzy bębny, jedna dźwignia";
I18N.pl.slotRule = "dopasuj bębny: trójka płaci 5x stawki, para zwraca 2x.";
I18N.pl.slotSpin = "POCIĄGNIJ DŹWIGNIĘ";
I18N.pl.slotTriple = "TRÓJKA!";
I18N.pl.slotPair = "para!";
I18N.pl.slotWin = "+{n} punktów!";
I18N.pl.slotLose = "brak pary - {n} punktów przepadło";
I18N.pl.slotFree = "(gra za darmo - bez nagrody)";
I18N.pl.dodName = "Podwój albo Nic";
I18N.pl.dodDesc = "tajne: zgaduj monetę, wypłać dużą kasę";
I18N.pl.dodRule = "trafnie zgadnij monetę, a pula się podwaja. jeden zły strzał i tracisz wszystko. wypłać kiedy chcesz, max 8 rzutów!";
I18N.pl.dodHeads = "RESZKA";   /* polish: orzel/reszka - call is heads/tails anyway */
I18N.pl.dodTails = "ORZEŁ";
I18N.pl.dodPot = "pula: {n}";
I18N.pl.dodRound = "rzut {n} z 8";
I18N.pl.dodResult = "{s}! pula to teraz {n}!";
I18N.pl.dodBusted = "{s}... przegrana! tracisz {n}";
I18N.pl.dodCash = "wypłać {n}";
I18N.pl.dodCashed = "wypłacono {n} punktów!";
I18N.pl.dodMax = "8 trafnych z rzędu - maksimum! bierzesz {n}!";
I18N.pl.typeName = "Szybkość Pisania";
I18N.pl.typeDesc = "tajne: przepisz to, szybko";
I18N.pl.typeRule = "przepisz zdanie dokładnie tak, jak jest. 45+ słów na minutę = 60 punktów!";
I18N.pl.typePlaceholder = "zacznij pisać tutaj...";
I18N.pl.typeResult = "{n} SPM w {s} sekundach!";

I18N.en.wamName = "Whack-a-Mole";
I18N.en.wamDesc = "bop the mole before it escapes";
I18N.en.wamRule = "click the mole the moment it pops up! 3 escapes and the game ends.";
I18N.en.wamStart = "start bopping";
I18N.en.wamLine = "score {n} - escapes {m}/3";
I18N.en.wamOver = "the mole got away 3 times - you whacked {n}!";
I18N.en.mmName = "Mastermind";
I18N.en.mmDesc = "secret: crack the 4-digit code";
I18N.en.mmRule = "crack the hidden code (4 different digits, 1-8) in 10 tries. A = right digit right spot, B = right digit wrong spot.";
I18N.en.mmGuess = "GUESS";
I18N.en.mmFb = "{g} -> {a}A {b}B";
I18N.en.mmWin = "Cracked in {n} tries!";
I18N.en.mmLose = "Out of tries - the code was {c}.";
I18N.en.mmBad = "need 4 DIFFERENT digits from 1 to 8";
I18N.en.mmLeft = "tries left: {n}";
I18N.en.hanoiName = "Tower of Hanoi";
I18N.en.hanoiDesc = "secret: move the whole stack to peg C";
I18N.en.hanoiRule = "move the stack to peg C - a bigger disc can never sit on a smaller one.";
I18N.en.hanoiHelp = "click a peg to pick its top disc, click another peg to drop";
I18N.en.hanoiWin = "Solved in {n} moves!";
I18N.en.hanoiIll = "illegal move - bigger disc can't go on a smaller one";
I18N.en.plName = "Plinko";
I18N.en.plDesc = "secret: drop the chip, pray for the 3x";
I18N.en.plRule = "drop the chip down the pegs: 0x = lose all, 0.5x = half back, 1x = push, 3x = JACKPOT!";
I18N.en.plDrop = "DROP THE CHIP";
I18N.en.plJack = "3x JACKPOT! +{n} points!";
I18N.en.plHalf = "{n} points back";
I18N.en.plPush = "1x - stake back";
I18N.en.plGone = "0x - your stake is gone";
I18N.en.plFree = "(free play - no prize)";
I18N.pl.wamName = "Kret";
I18N.pl.wamDesc = "traf kreta zanim ucieknie";
I18N.pl.wamRule = "kliknij kreta, gdy wyskoczy! 3 ucieczki i koniec gry.";
I18N.pl.wamStart = "zaczynaj";
I18N.pl.wamLine = "wynik {n} - ucieczki {m}/3";
I18N.pl.wamOver = "kret uciekł 3 razy - trafiłeś {n}!";
I18N.pl.mmName = "Mastermind";
I18N.pl.mmDesc = "tajne: złam 4-cyfrowy kod";
I18N.pl.mmRule = "złam ukryty kod (4 różne cyfry, 1-8) w 10 próbach. A = dobra cyfra i dobre miejsce, B = dobra cyfra i złe miejsce.";
I18N.pl.mmGuess = "PRÓBA";
I18N.pl.mmFb = "{g} -> {a}A {b}B";
I18N.pl.mmWin = "Złamany w {n} próbach!";
I18N.pl.mmLose = "Koniec prób - kod to {c}.";
I18N.pl.mmBad = "potrzebne 4 RÓŻNE cyfry od 1 do 8";
I18N.pl.mmLeft = "próby pozostały: {n}";
I18N.pl.hanoiName = "Wieża Hanoi";
I18N.pl.hanoiDesc = "tajne: przenieś cały stos na słupek C";
I18N.pl.hanoiRule = "przenieś stos na słupek C - większy krążek nigdy nie leży na mniejszym.";
I18N.pl.hanoiHelp = "kliknij słupek, żeby wziąć górny krążek, potem kliknij słupek docelowy";
I18N.pl.hanoiWin = "Rozwiązane w {n} ruchach!";
I18N.pl.hanoiIll = "nielegalny ruch - większy krążek nie może leżeć na mniejszym";
I18N.pl.plName = "Plinko";
I18N.pl.plDesc = "tajne: upuść żeton i licz na 3x";
I18N.pl.plRule = "upuść żeton: 0x = wszystko przepadło, 0.5x = połowa z powrotem, 1x = push, 3x = JACKPOT!";
I18N.pl.plDrop = "UPUŚĆ ŻETON";
I18N.pl.plJack = "JACKPOT 3x! +{n} punktów!";
I18N.pl.plHalf = "{n} punktów z powrotem";
I18N.pl.plPush = "1x - stawka wraca";
I18N.pl.plGone = "0x - stawka przepadła";
I18N.pl.plFree = "(gra za darmo - bez nagrody)";

I18N.en.loName = "Lights Out";
I18N.en.loDesc = "flip them all off";
I18N.en.loRule = "clicking a light flips it AND its neighbours. turn every light off!";
I18N.en.loMoves = "moves: {n}";
I18N.en.loWin = "All lights out in {n} moves!";
I18N.en.swName = "Word Scramble";
I18N.en.swDesc = "unscramble the word";
I18N.en.swRule = "unscramble the word - 3 tries per word, a solved word pays 30 points!";
I18N.en.swWrong = "not quite - {n} tries left";
I18N.en.swWin = "That's it - {w}!";
I18N.en.swLose = "out of tries - it was {w}";
I18N.en.stName = "Star Catcher";
I18N.en.stDesc = "catch the falling stars";
I18N.en.stRule = "move with A/D or arrow keys. catch stars, 3 escapes = game over. 5 points per star!";
I18N.en.stLine = "stars {n} - escapes {m}/3";
I18N.en.stOver = "you caught {n} stars!";
I18N.en.lrName = "Lucky Race";
I18N.en.lrDesc = "bet on a runner - pays 3:1";
I18N.en.lrRule = "pick your runner, watch the chaos. first to the finish wins! your runner pays 3:1.";
I18N.en.lrWin = "Runner {n} wins! +{k} points!";
I18N.en.lrLose = "Runner {n} wins - you lose {b} points";
I18N.en.lrFree = "Runner {n} wins! (free play)";
I18N.en.boName = "Breakout";
I18N.en.boDesc = "smash every brick";
I18N.en.boRule = "move the paddle with A/D, arrows or the buttons. 3 balls - clear the whole wall!";
I18N.en.boLine = "balls: {n} - bricks left: {m}";
I18N.en.boWin = "Wall cleared!";
I18N.en.boLose = "Out of balls!";
I18N.pl.loName = "Zgaś Światła";
I18N.pl.loDesc = "zgaś wszystkie";
I18N.pl.loRule = "kliknięcie światła odwraca je ORAZ sąsiadów. zgaś wszystkie!";
I18N.pl.loMoves = "ruchy: {n}";
I18N.pl.loWin = "Wszystko zgaszone w {n} ruchach!";
I18N.pl.swName = "Pomieszane Litery";
I18N.pl.swDesc = "ułóż literki";
I18N.pl.swRule = "ułóż słowo - 3 próby na słowo, każde słowo warte 30 punktów!";
I18N.pl.swWrong = "nie to - zostało {n} prób";
I18N.pl.swWin = "To to - {w}!";
I18N.pl.swLose = "koniec prób - to było {w}";
I18N.pl.stName = "Łowca Gwiazdek";
I18N.pl.stDesc = "łap spadające gwiazdki";
I18N.pl.stRule = "steruj A/D lub strzałkami. łap gwiazdki, 3 ucieczki = koniec. 5 punktów za gwiazdkę!";
I18N.pl.stLine = "gwiazdki {n} - ucieczki {m}/3";
I18N.pl.stOver = "złapałeś {n} gwiazdek!";
I18N.pl.lrName = "Szczęśliwy Wyścig";
I18N.pl.lrDesc = "postaw na biegacza - płaci 3:1";
I18N.pl.lrRule = "wybierz biegacza i oglądaj chaos. pierwszy na mecie wygrywa! twój biegacz płaci 3:1.";
I18N.pl.lrWin = "Biegacz {n} wygrywa! +{k} punktów!";
I18N.pl.lrLose = "Biegacz {n} wygrywa - tracisz {b} punktów";
I18N.pl.lrFree = "Biegacz {n} wygrywa! (za darmo)";
I18N.pl.boName = "Breakout";
I18N.pl.boDesc = "rozwal wszystkie cegły";
I18N.pl.boRule = "poruszaj paletką A/D, strzałkami lub przyciskami. 3 piłki - zniszcz całą ścianę!";
I18N.pl.boLine = "piłki: {n} - cegły: {m}";
I18N.pl.boWin = "Ściana rozbita!";
I18N.pl.boLose = "Koniec piłek!";

I18N.en.peName = "Penalty Shootout";
I18N.en.peDesc = "score more than the machine";
I18N.en.peRule = "5 kicks each way. match the keeper's side to SAVE, otherwise GOAL. best score after 5+5 shots wins 60 points!";
I18N.en.peL = "LEFT";
I18N.en.peC = "CENTER";
I18N.en.peR = "RIGHT";
I18N.en.peGoal = "GOAL!";
I18N.en.peSaved = "SAVED!";
I18N.en.peStatus = "{a} - {b}  (round {r}/5)";
I18N.en.peWin = "You win {a}-{b}!";
I18N.en.peLose = "You lose {a}-{b}.";
I18N.en.peTie = "Draw {a}-{b}!";
I18N.en.knName = "Lotto";
I18N.en.knDesc = "pick 5, pray to the draw";
I18N.en.knRule = "5 numbers (1-20) + a stake. the draw picks 10: 3 matches = 2x, 4 = 6x, 5 = 25x!";
I18N.en.knPicked = "selected {n}/5";
I18N.en.knNeed = "pick exactly 5 different numbers (1-20)";
I18N.en.knDraw = "DRAW!";
I18N.en.knDrawn = "drawn: {n}";
I18N.en.knWin = "+{n} points! ({m} matches)";
I18N.en.knLose = "only {m} matches - {b} points gone";
I18N.en.nimName = "Matchsticks";
I18N.en.nimDesc = "beat the machine at 21";
I18N.en.nimRule = "take 1-3 each turn - whoever takes the LAST one WINS. the machine plays perfectly, good luck :)";
I18N.en.nimLeft = "sticks left: {n}";
I18N.en.nimYou = "you take {n} - {m} left";
I18N.en.nimAi = "machine takes {n} - {m} left";
I18N.en.nimWin = "You took the last one!";
I18N.en.nimLose = "The machine took the last one.";
I18N.en.dcName = "Depth Charge";
I18N.en.dcDesc = "hunt the submarine";
I18N.en.dcRule = "a 3-cell submarine hides in the 8x8 grid. 12 shots. X = hit, . = miss. sink it for 70 points!";
I18N.en.dcLeft = "shots left: {n}";
I18N.en.dcHit = "HIT!";
I18N.en.dcMiss = "miss";
I18N.en.dcWin = "Submarine sunk with {n} shots left!";
I18N.en.dcLose = "Out of shots - it got away.";
I18N.en.p15Name = "15 Puzzle";
I18N.en.p15Desc = "slide the tiles into order";
I18N.en.p15Rule = "click a tile next to the empty space to slide it. get them in order 1 to 15!";
I18N.en.p15Moves = "moves: {n}";
I18N.en.p15Win = "Solved in {n} moves!";
I18N.en.p15Ill = "that tile is not next to the empty space";
I18N.pl.peName = "Karny";
I18N.pl.peDesc = "strzel więcej od maszyny";
I18N.pl.peRule = "5 strzałów w obie strony. zgodna strona = obrona, inna = gol. wyższy wynik po 5+5 strzałach wygrywa 60 punktów!";
I18N.pl.peL = "LEWO";
I18N.pl.peC = "ŚRODEK";
I18N.pl.peR = "PRAWO";
I18N.pl.peGoal = "GOL!";
I18N.pl.peSaved = "OBRONIONY!";
I18N.pl.peStatus = "{a} - {b}  (runda {r}/5)";
I18N.pl.peWin = "Wygrywasz {a}-{b}!";
I18N.pl.peLose = "Przegrywasz {a}-{b}.";
I18N.pl.peTie = "Remis {a}-{b}!";
I18N.pl.knName = "Lotto";
I18N.pl.knDesc = "wybierz 5, módl się o losowanie";
I18N.pl.knRule = "5 liczb (1-20) + stawka. losowanie wybiera 10: 3 trafienia = 2x, 4 = 6x, 5 = 25x!";
I18N.pl.knPicked = "wybrano {n}/5";
I18N.pl.knNeed = "wybierz dokładnie 5 różnych liczb (1-20)";
I18N.pl.knDraw = "LOSUJ!";
I18N.pl.knDrawn = "wylosowano: {n}";
I18N.pl.knWin = "+{n} punktów! ({m} trafień)";
I18N.pl.knLose = "tylko {m} trafień - {b} punktów przepadło";
I18N.pl.nimName = "Zapałki";
I18N.pl.nimDesc = "pokonaj maszynę w 21";
I18N.pl.nimRule = "bierz 1-3 co turę - ten, kto weźmie OSTATNIĄ, WYGRYWA. maszyna gra perfekcyjnie, powodzenia :)";
I18N.pl.nimLeft = "zostało zapałek: {n}";
I18N.pl.nimYou = "bierzesz {n} - zostało {m}";
I18N.pl.nimAi = "maszyna bierze {n} - zostało {m}";
I18N.pl.nimWin = "Wziąłeś ostatnią!";
I18N.pl.nimLose = "Maszyna wzięła ostatnią.";
I18N.pl.dcName = "Głęboka Bomba";
I18N.pl.dcDesc = "poluj na okręt";
I18N.pl.dcRule = "podwodny okręt (3 pola) kryje się w siatce 8x8. 12 strzałów. X = trafienie, . = pudło. zatop go za 70 punktów!";
I18N.pl.dcLeft = "pozostało strzałów: {n}";
I18N.pl.dcHit = "TRAFIENIE!";
I18N.pl.dcMiss = "pudło";
I18N.pl.dcWin = "Okręt zatopiony z {n} strzałami zapasowymi!";
I18N.pl.dcLose = "Koniec strzałów - uciekł.";
I18N.pl.p15Name = "Puzzle 15";
I18N.pl.p15Desc = "ułóż kafelki po kolei";
I18N.pl.p15Rule = "kliknij kafek obok pustego pola, żeby go przesunąć. ułóż je od 1 do 15!";
I18N.pl.p15Moves = "ruchy: {n}";
I18N.pl.p15Win = "Rozwiązane w {n} ruchach!";
I18N.pl.p15Ill = "ten kafek nie sąsiaduje z pustym polem";

I18N.en.itmCalc = "Calculator";
I18N.en.itmCalcD = "Math Quiz pays DOUBLE";
I18N.en.itmClock = "Alarm Clock";
I18N.en.itmClockD = "Daily bonus is doubled (100 instead of 50)";
I18N.en.itmPaddle = "Wide Paddle";
I18N.en.itmPaddleD = "Your Pong paddle is 50% wider";
I18N.en.itmDetector = "Metal Detector";
I18N.en.itmDetectorD = "Minesweeper reveals one mine at the start";
I18N.en.itmBall = "Extra Ball";
I18N.en.itmBallD = "Breakout starts with 4 balls instead of 3";
I18N.en.itmTip = "Racing Form";
I18N.en.itmTipD = "Lucky Race: your runner gets a head start";
I18N.en.raceTip = "tipster's tip: runner {n} looks fast this race!";
I18N.pl.itmCalc = "Kalkulator";
I18N.pl.itmCalcD = "Quiz Matematyczny płaci PODWÓJNIE";
I18N.pl.itmClock = "Budzik";
I18N.pl.itmClockD = "Dzienny bonus podwojony (100 zamiast 50)";
I18N.pl.itmPaddle = "Szeroka Paletka";
I18N.pl.itmPaddleD = "Twoja paletka w Pongu jest o 50% szersza";
I18N.pl.itmDetector = "Wykrywacz Metalu";
I18N.pl.itmDetectorD = "Saper pokazuje jedną minę na starcie";
I18N.pl.itmBall = "Dodatkowa Piłka";
I18N.pl.itmBallD = "Breakout zaczyna z 4 zamiast 3 piłek";
I18N.pl.itmTip = "Forma Wyścigowa";
I18N.pl.itmTipD = "Szczęśliwy Wyścig: twój biegacz ma forę";
I18N.pl.raceTip = "tipster mówi: biegacz {n} wygląda na szybkiego!";


I18N.en.cdName = "Car Dodge";
I18N.en.cdDesc = "dodge the traffic - code game";
I18N.en.cdRule = "steer with A/D or arrow keys. dodge the oncoming cars and road obstacles. +1 score every 3 seconds, speed rises every 10 seconds, and the final score is multiplied by 1.5! (q not needed - just don't crash)";
I18N.en.cdLine = "score {n} - speed lv {lv} - {s}s";
I18N.en.cdCrash = "CRASH! You survived {s}s - raw score {n}";
I18N.en.cdFinal = "Final score (x1.5): {n}";
I18N.pl.cdName = "Unikaj Aut";
I18N.pl.cdDesc = "unikaj ruchu - gra z kodu";
I18N.pl.cdRule = "steruj A/D lub strzałkami. unikaj jadących naprzeciw aut i przeszkód na drodze. +1 punkt co 3 sekundy, prędkość rośnie co 10 sekund, a końcowy wynik jest mnożony przez 1.5!";
I18N.pl.cdLine = "wynik {n} - prędkość lv {lv} - {s}s";
I18N.pl.cdCrash = "WYPAD! Przetrwałeś {s}s - wynik {n}";
I18N.pl.cdFinal = "Wynik końcowy (x1.5): {n}";

I18N.en.chessName = "Chess";
I18N.en.chessDesc = "full chess - play bots or a friend";
I18N.en.chessIntro = "Classic chess against the computer. Click a piece, then a highlighted square.";
I18N.en.chessYouPlay = "You play:";
I18N.en.chessWhite = "White";
I18N.en.chessBlack = "Black";
I18N.en.chessRandom = "Random";
I18N.en.chessEasySub = "bot blunders a lot";
I18N.en.chessMedSub = "bot thinks a few moves ahead";
I18N.en.chessHardSub = "bot plays properly (slow thinker)";
I18N.en.chessCheck = "CHECK!";
I18N.en.chessResignBtn = "Resign";
I18N.en.chessYouAre = "You are {c}";
I18N.en.chessMate = "checkmate";
I18N.en.chessStale = "stalemate";
I18N.en.chessInsuff = "not enough pieces to mate";
I18N.en.chessFifty = "50-move rule";
I18N.en.chessRep = "threefold repetition";
I18N.en.chessResign = "resignation";
I18N.pl.chessName = "Szachy";
I18N.pl.chessDesc = "pełne szachy - graj z botem albo ze znajomym";
I18N.pl.chessIntro = "Klasyczne szachy z komputerem. Kliknij figurę, potem podświetlone pole.";
I18N.pl.chessYouPlay = "Grasz:";
I18N.pl.chessWhite = "Białymi";
I18N.pl.chessBlack = "Czarnymi";
I18N.pl.chessRandom = "Losowo";
I18N.pl.chessEasySub = "bot robi dużo błędów";
I18N.pl.chessMedSub = "bot liczy kilka ruchów naprzód";
I18N.pl.chessHardSub = "bot gra poważnie (długo myśli)";
I18N.pl.chessCheck = "SZACH!";
I18N.pl.chessResignBtn = "Poddaj się";
I18N.pl.chessYouAre = "Grasz {c}";
I18N.pl.chessMate = "mat";
I18N.pl.chessStale = "pat";
I18N.pl.chessInsuff = "za mało figur na mata";
I18N.pl.chessFifty = "reguła 50 ruchów";
I18N.pl.chessRep = "trzykrotne powtórzenie";
I18N.pl.chessResign = "poddanie";

I18N.en.mpNimRule = "Take 1-3 sticks each turn. Whoever takes the LAST stick wins!";
I18N.en.mpNimOpp = "{p} takes {n} - {m} left";
I18N.en.mpPongRule = "Up/Down or W/S moves your paddle. First to 5 wins.";
I18N.en.mpPenShoot = "You SHOOT - pick a corner!";
I18N.en.mpPenKeep = "You are the KEEPER - guess the corner!";
I18N.en.mpPenWait = "Waiting for the opponent...";
I18N.en.mpPenLine = "{who}: shot {s}, keeper dove {k} - {r}";
I18N.en.mpBjRule = "Both of you play against the same dealer. Beat the dealer by more than the other player!";
I18N.en.mpBjCards = "cards";
I18N.en.mpBjDone = "done";
I18N.en.mpBjWait = "Waiting for the opponent to finish...";
I18N.en.mpBjWinW = "beats the dealer";
I18N.en.mpBjPushW = "push";
I18N.en.mpBjLoseW = "loses to the dealer";
I18N.en.mpBjBustW = "BUST";
I18N.pl.mpNimRule = "Bierz 1-3 zapałki na turę. Kto weźmie OSTATNIĄ, wygrywa!";
I18N.pl.mpNimOpp = "{p} bierze {n} - zostało {m}";
I18N.pl.mpPongRule = "Góra/Dół lub W/S rusza rakietą. Pierwszy do 5 wygrywa.";
I18N.pl.mpPenShoot = "STRZELASZ - wybierz róg!";
I18N.pl.mpPenKeep = "Jesteś BRAMKARZEM - zgadnij róg!";
I18N.pl.mpPenWait = "Czekam na przeciwnika...";
I18N.pl.mpPenLine = "{who}: strzał {s}, bramkarz rzucił się {k} - {r}";
I18N.pl.mpBjRule = "Obaj gracie przeciw temu samemu krupierowi. Pokonaj krupiera lepiej niż rywal!";
I18N.pl.mpBjCards = "kart";
I18N.pl.mpBjDone = "skończył";
I18N.pl.mpBjWait = "Czekam aż przeciwnik skończy...";
I18N.pl.mpBjWinW = "pokonuje krupiera";
I18N.pl.mpBjPushW = "remis z krupierem";
I18N.pl.mpBjLoseW = "przegrywa z krupierem";
I18N.pl.mpBjBustW = "FURA";

I18N.en.mpDuelIntro = "SCORE DUEL: you both play this game for {s} seconds, starting with 100 points. Whoever gains more wins. Your real points are safe.";
I18N.en.mpDuelGo = "starting in {n}...";
I18N.en.mpDuelBar = "DUEL vs {p} | {s}s left | score {n}";
I18N.en.mpDuelWait = "Time! Your score: {n}. Waiting for {p} to finish...";
I18N.en.mpDuelForfeit = "Forfeit";
I18N.pl.mpDuelIntro = "POJEDYNEK NA PUNKTY: oboje gracie w tę grę przez {s} sekund, zaczynając od 100 punktów. Wygrywa ten, kto zyska więcej. Twoje prawdziwe punkty są bezpieczne.";
I18N.pl.mpDuelGo = "start za {n}...";
I18N.pl.mpDuelBar = "POJEDYNEK z {p} | zostało {s}s | wynik {n}";
I18N.pl.mpDuelWait = "Koniec czasu! Twój wynik: {n}. Czekam aż {p} skończy...";
I18N.pl.mpDuelForfeit = "Poddaj się";

I18N.en.botName = "Computer";
I18N.en.bsName = "Battleship";
I18N.en.bsDesc = "sink the whole enemy fleet - vs bot or friend";
I18N.en.bsIntro = "Place your 5 ships, then take turns firing. Sink every enemy ship to win!";
I18N.en.bsPlace = "Place the {len}-long ship: click where it starts (ROTATE turns it)";
I18N.en.bsAllPlaced = "All ships placed - press READY!";
I18N.en.bsRandom = "RANDOM";
I18N.en.bsClear = "CLEAR";
I18N.en.bsReady = "READY";
I18N.en.bsBadSpot = "The ship doesn't fit there.";
I18N.en.bsEnemy = "Enemy waters (click to fire)";
I18N.en.bsYours = "Your fleet";
I18N.en.bsFire = "{who} fired at {c}: {r}";
I18N.en.bsHit = "HIT!";
I18N.en.bsMiss = "miss";
I18N.en.bsSunk = "SUNK a {n}-long ship!";
I18N.en.chipName = "Chip Challenge";
I18N.en.chipDesc = "poison 3 chips - eat all 3 poisoned ones first and you lose";
I18N.en.chipIntro = "Secretly POISON 3 chips on {p}'s plate. Then you each eat from your own plate, one chip per turn. Eat all 3 chips your opponent poisoned before they do and YOU LOSE!";
I18N.en.chipPick = "Pick 3 chips to poison on {p}'s plate ({n}/3)";
I18N.en.chipYourPlate = "Your plate - eat a chip";
I18N.en.chipOppPlate = "{p}'s plate";
I18N.en.chipStrikes = "poisoned eaten: {n}/3";
I18N.en.chipAte = "{who} ate a chip: {r}";
I18N.en.chipPoison = "POISONED!";
I18N.en.chipSafe = "safe";
I18N.en.mpsBad = "That isn't valid - try again.";
I18N.en.mpsWaitSet = "Waiting for {p} to finish setting theirs...";
I18N.en.mpsLock = "Lock it in";
I18N.en.mpsSetNum = "Pick a secret number 1-100 for {p} to guess";
I18N.en.mpsGuessNum = "Guess {p}'s number for you - tries left: {n}";
I18N.en.mpsLow = "too low";
I18N.en.mpsHigh = "too high";
I18N.en.mpsSolved = "SOLVED";
I18N.en.mpsFailed = "failed";
I18N.en.mpsTriesUsed = "tries used";
I18N.en.mpsMine = "Your secret was: {x}";
I18N.en.mpsReveal = "{p}'s secret was: {x}";
I18N.en.mpsRes = "{n}: {u} tries - {r}";
I18N.en.mpsSetWord = "Pick a secret word (3-14 letters) for {p} to guess";
I18N.en.mpsGuessWord = "Guess the word - wrong guesses {w}/{m}";
I18N.en.mpsWrongL = "Wrong:";
I18N.en.mpsSetCode = "Pick a secret code for {p}: 4 DIFFERENT digits, 1-8";
I18N.en.mpsGuessCode = "Crack the code - tries left: {n}";
I18N.en.mpsAB = "A={a}  B={b}";
I18N.en.mpsRotate = "ROTATE";
I18N.en.mpsSetSub = "Hide a 3-cell submarine for {p}: click where it starts (ROTATE turns it)";
I18N.en.mpsGuessSub = "Hunt {p}'s submarine - shots left: {n}";
I18N.pl.botName = "Komputer";
I18N.pl.bsName = "Statki";
I18N.pl.bsDesc = "zatop całą flotę wroga - z botem lub ze znajomym";
I18N.pl.bsIntro = "Ustaw 5 statków, potem strzelajcie na zmianę. Zatop wszystkie wrogie statki!";
I18N.pl.bsPlace = "Ustaw statek o długości {len}: kliknij początek (OBRÓĆ zmienia kierunek)";
I18N.pl.bsAllPlaced = "Wszystkie statki ustawione - kliknij GOTOWE!";
I18N.pl.bsRandom = "LOSOWO";
I18N.pl.bsClear = "WYCZYŚĆ";
I18N.pl.bsReady = "GOTOWE";
I18N.pl.bsBadSpot = "Statek tu się nie mieści.";
I18N.pl.bsEnemy = "Wody wroga (kliknij by strzelić)";
I18N.pl.bsYours = "Twoja flota";
I18N.pl.bsFire = "{who} strzela w {c}: {r}";
I18N.pl.bsHit = "TRAFIONY!";
I18N.pl.bsMiss = "pudło";
I18N.pl.bsSunk = "ZATOPIONY statek o długości {n}!";
I18N.pl.chipName = "Chip Challenge";
I18N.pl.chipDesc = "zatruj 3 chipsy - kto pierwszy zje wszystkie 3 zatrute, przegrywa";
I18N.pl.chipIntro = "Potajemnie ZATRUJ 3 chipsy na talerzu gracza {p}. Potem każdy je ze swojego talerza po jednym chipsie na turę. Zjedz wszystkie 3 chipsy zatrute przez przeciwnika przed nim i PRZEGRYWASZ!";
I18N.pl.chipPick = "Wybierz 3 chipsy do zatrucia na talerzu gracza {p} ({n}/3)";
I18N.pl.chipYourPlate = "Twój talerz - zjedz chipsa";
I18N.pl.chipOppPlate = "Talerz gracza {p}";
I18N.pl.chipStrikes = "zjedzone zatrute: {n}/3";
I18N.pl.chipAte = "{who} zjada chipsa: {r}";
I18N.pl.chipPoison = "ZATRUTY!";
I18N.pl.chipSafe = "bezpieczny";
I18N.pl.mpsBad = "To nie jest poprawne - spróbuj ponownie.";
I18N.pl.mpsWaitSet = "Czekam aż {p} skończy ustawianie...";
I18N.pl.mpsLock = "Zatwierdź";
I18N.pl.mpsSetNum = "Wybierz tajną liczbę 1-100 dla gracza {p}";
I18N.pl.mpsGuessNum = "Zgadnij liczbę gracza {p} - zostało prób: {n}";
I18N.pl.mpsLow = "za mało";
I18N.pl.mpsHigh = "za dużo";
I18N.pl.mpsSolved = "ROZWIĄZANE";
I18N.pl.mpsFailed = "nieudane";
I18N.pl.mpsTriesUsed = "użytych prób";
I18N.pl.mpsMine = "Twój sekret to: {x}";
I18N.pl.mpsReveal = "Sekret gracza {p} to: {x}";
I18N.pl.mpsRes = "{n}: {u} prób - {r}";
I18N.pl.mpsSetWord = "Wybierz tajne słowo (3-14 liter) dla gracza {p}";
I18N.pl.mpsGuessWord = "Zgadnij słowo - błędne litery {w}/{m}";
I18N.pl.mpsWrongL = "Błędne:";
I18N.pl.mpsSetCode = "Wybierz tajny kod dla gracza {p}: 4 RÓŻNE cyfry, 1-8";
I18N.pl.mpsGuessCode = "Złam kod - zostało prób: {n}";
I18N.pl.mpsAB = "A={a}  B={b}";
I18N.pl.mpsRotate = "OBRÓĆ";
I18N.pl.mpsSetSub = "Ukryj 3-polowy okręt dla gracza {p}: kliknij początek (OBRÓĆ zmienia kierunek)";
I18N.pl.mpsGuessSub = "Szukaj okrętu gracza {p} - zostało strzałów: {n}";

I18N.en.mpsTitleNote = "";

I18N.en.admPlayer = "Player control";
I18N.en.admBanned = "You are banned";
I18N.en.admBannedMsg = "The host banned you from playing. Time left: {t}";
I18N.en.admBanBanner = "BANNED - you cannot play for {t}";
I18N.en.admGotPoints = "The host gave you {n} points!";
I18N.en.admLostPoints = "The host took {n} points from you!";
I18N.en.admBanToast = "The host banned you for {m} minutes.";
I18N.en.admUnbanToast = "You were unbanned.";
I18N.pl.admPlayer = "Panel gracza";
I18N.pl.admBanned = "Masz bana";
I18N.pl.admBannedMsg = "Host zbanował Cię w grach. Pozostało: {t}";
I18N.pl.admBanBanner = "BAN - nie możesz grać jeszcze {t}";
I18N.pl.admGotPoints = "Host dał Ci {n} punktów!";
I18N.pl.admLostPoints = "Host zabrał Ci {n} punktów!";
I18N.pl.admBanToast = "Host zbanował Cię na {m} min.";
I18N.pl.admUnbanToast = "Zostałeś odbanowany.";

I18N.en.rrName = "Russian Roulette";
I18N.en.rrDesc = "6 chambers, 1 blank - take turns, last one standing wins";
I18N.en.rrRule = "One blank in a 6-chamber revolver. SPIN once per move, then SHOT yourself or SHOT the opponent. Click = safe. BANG = out.";
I18N.en.rrPull = "PULL TRIGGER";
I18N.en.rrSpin = "SPIN";
I18N.en.rrStatus = "chamber step: {n}  ·  spun this move: {s}";
I18N.en.rrClick = "{who}: click... safe";
I18N.en.rrBang = "{who}: BANG! out";
I18N.en.rrSpun = "{who} spun the cylinder";
I18N.en.rrWin = "You win - the other side is out!";
I18N.en.rrLose = "You're out. Better luck next time.";
I18N.en.botName = I18N.en.botName || "Computer";

I18N.pl.rrName = "Rosyjska Ruletka";
I18N.pl.rrDesc = "6 komór, 1 ślepy nabój - tury, ostatni stoi wygrywa";
I18N.pl.rrRule = "Jeden ślepy nabój w 6-komorowym rewolwerze. SPIN raz na turę, potem SHOT w siebie albo SHOT w przeciwnika. Click = bezpiecznie. BANG = out.";
I18N.pl.rrPull = "POCIĄGNIJ SPUST";
I18N.pl.rrSpin = "SPIN";
I18N.pl.rrStatus = "krok bębna: {n}  ·  spin w tej turze: {s}";
I18N.pl.rrClick = "{who}: click... bezpiecznie";
I18N.pl.rrBang = "{who}: BANG! out";
I18N.pl.rrSpun = "{who} zakręcił bębnem";
I18N.pl.rrWin = "Wygrywasz - przeciwnik out!";
I18N.pl.rrLose = "Jesteś out. Może następnym razem.";
I18N.en.rrShot = "SHOT";
I18N.en.rrShotOpp = "SHOT {p}";
I18N.en.rrClickAt = "{who} aims at {target}: click... safe";
I18N.en.rrBangAt = "{who} aims at {target}: BANG! out";
I18N.pl.rrShot = "SHOT";
I18N.pl.rrShotOpp = "SHOT {p}";
I18N.pl.rrClickAt = "{who} celuje w {target}: click... bezpiecznie";
I18N.pl.rrBangAt = "{who} celuje w {target}: BANG! out";

/* ==== chess.js ==== */
/* ============================================================
   kocik's arcade - CHESS (engine + bot + board UI + multiplayer view)
   ES5, no dependencies. Loaded BEFORE game.js (the menu needs viewChess).

   Pieces: 0 empty, 1 P, 2 N, 3 B, 4 R, 5 Q, 6 K ; black = +8
   Board : 0x88 array (index = rank*16 + file, rank 0 = white's back rank)
   ============================================================ */

var CH_P = 1, CH_N = 2, CH_B = 3, CH_R = 4, CH_Q = 5, CH_K = 6;
var CH_KN = [33, 31, 18, 14, -33, -31, -18, -14];
var CH_DB = [17, 15, -17, -15];
var CH_DR = [16, -16, 1, -1];
var CH_DK = [17, 15, -17, -15, 16, -16, 1, -1];
var CH_START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
var CH_CRMASK = {};
CH_CRMASK[0] = 2; CH_CRMASK[7] = 1; CH_CRMASK[4] = 3;
CH_CRMASK[112] = 8; CH_CRMASK[119] = 4; CH_CRMASK[116] = 12;

/* ---------- position ---------- */
function chessEmpty() {
  var b = [];
  for (var i = 0; i < 128; i++) b.push(0);
  return { b: b, side: 0, cr: 0, ep: -1, half: 0, full: 1, ksq: [4, 116], stack: [] };
}

function chessFromFen(fen) {
  var pos = chessEmpty();
  var parts = String(fen).split(" ");
  var rows = parts[0].split("/");
  var map = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 };
  for (var r = 0; r < 8; r++) {
    var rank = 7 - r, file = 0, row = rows[r] || "";
    for (var i = 0; i < row.length; i++) {
      var ch = row.charAt(i);
      if (ch >= "1" && ch <= "8") { file += parseInt(ch, 10); continue; }
      var lower = ch.toLowerCase();
      var pc = map[lower];
      if (!pc) continue;
      var color = ch === lower ? 8 : 0;
      var sq = rank * 16 + file;
      pos.b[sq] = pc + color;
      if (pc === CH_K) pos.ksq[color ? 1 : 0] = sq;
      file++;
    }
  }
  pos.side = parts[1] === "b" ? 1 : 0;
  var c = parts[2] || "-";
  if (c.indexOf("K") !== -1) pos.cr |= 1;
  if (c.indexOf("Q") !== -1) pos.cr |= 2;
  if (c.indexOf("k") !== -1) pos.cr |= 4;
  if (c.indexOf("q") !== -1) pos.cr |= 8;
  if (parts[3] && parts[3] !== "-") {
    pos.ep = (parseInt(parts[3].charAt(1), 10) - 1) * 16 + (parts[3].charCodeAt(0) - 97);
  }
  pos.half = parseInt(parts[4], 10) || 0;
  pos.full = parseInt(parts[5], 10) || 1;
  return pos;
}

function chessNew() { return chessFromFen(CH_START); }

function chessSqName(sq) {
  return String.fromCharCode(97 + (sq & 7)) + String((sq >> 4) + 1);
}

function chessToFen(pos) {
  var letters = ".pnbrqk", out = [];
  for (var rank = 7; rank >= 0; rank--) {
    var row = "", empty = 0;
    for (var file = 0; file < 8; file++) {
      var p = pos.b[rank * 16 + file];
      if (!p) { empty++; continue; }
      if (empty) { row += empty; empty = 0; }
      var ch = letters.charAt(p & 7);
      row += (p & 8) ? ch : ch.toUpperCase();
    }
    if (empty) row += empty;
    out.push(row);
  }
  var cr = "";
  if (pos.cr & 1) cr += "K";
  if (pos.cr & 2) cr += "Q";
  if (pos.cr & 4) cr += "k";
  if (pos.cr & 8) cr += "q";
  return out.join("/") + " " + (pos.side ? "b" : "w") + " " + (cr || "-") + " " +
    (pos.ep >= 0 ? chessSqName(pos.ep) : "-") + " " + pos.half + " " + pos.full;
}

/* position key for repetition (board + side + castling + ep) */
function chessKey(pos) {
  return chessToFen(pos).split(" ").slice(0, 4).join(" ");
}

/* ---------- attacks ---------- */
function chessAttacked(pos, sq, by) {
  var b = pos.b, i, to, p;
  var pawn = by ? (CH_P + 8) : CH_P;
  var pa = by ? [15, 17] : [-15, -17];
  for (i = 0; i < 2; i++) {
    to = sq + pa[i];
    if (!(to & 0x88) && b[to] === pawn) return true;
  }
  var kn = CH_N + (by ? 8 : 0);
  for (i = 0; i < 8; i++) {
    to = sq + CH_KN[i];
    if (!(to & 0x88) && b[to] === kn) return true;
  }
  var kg = CH_K + (by ? 8 : 0);
  for (i = 0; i < 8; i++) {
    to = sq + CH_DK[i];
    if (!(to & 0x88) && b[to] === kg) return true;
  }
  var bq = [CH_B + (by ? 8 : 0), CH_Q + (by ? 8 : 0)];
  var rq = [CH_R + (by ? 8 : 0), CH_Q + (by ? 8 : 0)];
  for (i = 0; i < 4; i++) {
    to = sq + CH_DB[i];
    while (!(to & 0x88)) {
      p = b[to];
      if (p) { if (p === bq[0] || p === bq[1]) return true; break; }
      to += CH_DB[i];
    }
    to = sq + CH_DR[i];
    while (!(to & 0x88)) {
      p = b[to];
      if (p) { if (p === rq[0] || p === rq[1]) return true; break; }
      to += CH_DR[i];
    }
  }
  return false;
}

function chessInCheck(pos) {
  return chessAttacked(pos, pos.ksq[pos.side], pos.side ^ 1);
}

/* ---------- move generation (pseudo-legal) ---------- */
/* move: { f, t, p (promotion piece type or 0), c (captured piece), fl }
   fl: 1 = ep capture, 2 = castle king side, 4 = castle queen side, 8 = double push */
function chessGen(pos, capsOnly) {
  var b = pos.b, side = pos.side, moves = [], sq, p, to, i, d, q;
  var enemy = side ? 0 : 8;
  function add(f, t2, promo, cap, fl) {
    moves.push({ f: f, t: t2, p: promo || 0, c: cap || 0, fl: fl || 0 });
  }
  for (sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    p = b[sq];
    if (!p || ((p >> 3) !== side)) continue;
    var type = p & 7;
    if (type === CH_P) {
      var dir = side ? -16 : 16;
      var startRank = side ? 6 : 1;
      var promoRank = side ? 0 : 7;
      to = sq + dir;
      if (!(to & 0x88) && !b[to] && !capsOnly) {
        if ((to >> 4) === promoRank) {
          for (q = CH_Q; q >= CH_N; q--) add(sq, to, q, 0, 0);
        } else {
          add(sq, to, 0, 0, 0);
          if ((sq >> 4) === startRank && !b[to + dir]) add(sq, to + dir, 0, 0, 8);
        }
      } else if (!(to & 0x88) && !b[to] && capsOnly && (to >> 4) === promoRank) {
        add(sq, to, CH_Q, 0, 0);
      }
      for (i = -1; i <= 1; i += 2) {
        to = sq + dir + i;
        if (to & 0x88) continue;
        if (b[to] && (b[to] >> 3) === (side ^ 1)) {
          if ((to >> 4) === promoRank) {
            for (q = CH_Q; q >= CH_N; q--) add(sq, to, q, b[to], 0);
          } else add(sq, to, 0, b[to], 0);
        } else if (to === pos.ep) {
          add(sq, to, 0, CH_P + enemy, 1);
        }
      }
    } else if (type === CH_N || type === CH_K) {
      var dirs = type === CH_N ? CH_KN : CH_DK;
      for (i = 0; i < 8; i++) {
        to = sq + dirs[i];
        if (to & 0x88) continue;
        if (!b[to]) { if (!capsOnly) add(sq, to, 0, 0, 0); }
        else if ((b[to] >> 3) !== side) add(sq, to, 0, b[to], 0);
      }
      if (type === CH_K && !capsOnly) {
        var base = side ? 112 : 0;
        if (sq === base + 4 && !chessAttacked(pos, sq, side ^ 1)) {
          if ((pos.cr & (side ? 4 : 1)) && !b[base + 5] && !b[base + 6] &&
              b[base + 7] === CH_R + (side ? 8 : 0) &&
              !chessAttacked(pos, base + 5, side ^ 1) && !chessAttacked(pos, base + 6, side ^ 1)) {
            add(sq, base + 6, 0, 0, 2);
          }
          if ((pos.cr & (side ? 8 : 2)) && !b[base + 3] && !b[base + 2] && !b[base + 1] &&
              b[base] === CH_R + (side ? 8 : 0) &&
              !chessAttacked(pos, base + 3, side ^ 1) && !chessAttacked(pos, base + 2, side ^ 1)) {
            add(sq, base + 2, 0, 0, 4);
          }
        }
      }
    } else {
      var sl = type === CH_B ? CH_DB : (type === CH_R ? CH_DR : CH_DK);
      var n = sl.length;
      for (d = 0; d < n; d++) {
        to = sq + sl[d];
        while (!(to & 0x88)) {
          if (!b[to]) { if (!capsOnly) add(sq, to, 0, 0, 0); }
          else {
            if ((b[to] >> 3) !== side) add(sq, to, 0, b[to], 0);
            break;
          }
          to += sl[d];
        }
      }
    }
  }
  return moves;
}

/* ---------- make / unmake ---------- */
function chessMake(pos, m) {
  var b = pos.b, side = pos.side, piece = b[m.f];
  pos.stack.push({ cr: pos.cr, ep: pos.ep, half: pos.half, full: pos.full, piece: piece });
  b[m.f] = 0;
  if (m.fl & 1) b[m.t + (side ? 16 : -16)] = 0;
  b[m.t] = m.p ? (m.p + (side ? 8 : 0)) : piece;
  if (m.fl & 2) { b[m.t - 1] = b[m.t + 1]; b[m.t + 1] = 0; }
  if (m.fl & 4) { b[m.t + 1] = b[m.t - 2]; b[m.t - 2] = 0; }
  if ((piece & 7) === CH_K) pos.ksq[side] = m.t;
  if (CH_CRMASK[m.f]) pos.cr &= ~CH_CRMASK[m.f];
  if (CH_CRMASK[m.t]) pos.cr &= ~CH_CRMASK[m.t];
  pos.ep = (m.fl & 8) ? (m.f + m.t) / 2 : -1;
  if ((piece & 7) === CH_P || m.c) pos.half = 0; else pos.half++;
  if (side) pos.full++;
  pos.side = side ^ 1;
}

function chessUnmake(pos, m) {
  var u = pos.stack.pop(), b = pos.b;
  pos.side ^= 1;
  var side = pos.side;
  pos.cr = u.cr; pos.ep = u.ep; pos.half = u.half; pos.full = u.full;
  b[m.f] = u.piece;
  b[m.t] = 0;
  if (m.fl & 1) b[m.t + (side ? 16 : -16)] = CH_P + (side ? 0 : 8);
  else if (m.c) b[m.t] = m.c;
  if (m.fl & 2) { b[m.t + 1] = b[m.t - 1]; b[m.t - 1] = 0; }
  if (m.fl & 4) { b[m.t - 2] = b[m.t + 1]; b[m.t + 1] = 0; }
  if ((u.piece & 7) === CH_K) pos.ksq[side] = m.f;
}

function chessLegal(pos) {
  var all = chessGen(pos, false), out = [], side = pos.side;
  for (var i = 0; i < all.length; i++) {
    chessMake(pos, all[i]);
    if (!chessAttacked(pos, pos.ksq[side], side ^ 1)) out.push(all[i]);
    chessUnmake(pos, all[i]);
  }
  return out;
}

/* ---------- SAN ---------- */
function chessSan(pos, m, legal) {
  var p = pos.b[m.f], type = p & 7, s = "";
  if (m.fl & 2) s = "O-O";
  else if (m.fl & 4) s = "O-O-O";
  else {
    var cap = m.c || (m.fl & 1);
    if (type === CH_P) {
      if (cap) s += String.fromCharCode(97 + (m.f & 7)) + "x";
    } else {
      s += "?PNBRQK".charAt(type);
      var sameFile = false, sameRank = false, amb = false;
      for (var i = 0; i < legal.length; i++) {
        var o = legal[i];
        if (o !== m && o.t === m.t && (pos.b[o.f] & 7) === type && o.f !== m.f) {
          amb = true;
          if ((o.f & 7) === (m.f & 7)) sameFile = true;
          if ((o.f >> 4) === (m.f >> 4)) sameRank = true;
        }
      }
      if (amb) {
        if (!sameFile) s += String.fromCharCode(97 + (m.f & 7));
        else if (!sameRank) s += String((m.f >> 4) + 1);
        else s += chessSqName(m.f);
      }
      if (cap) s += "x";
    }
    s += chessSqName(m.t);
    if (m.p) s += "=" + "?PNBRQK".charAt(m.p);
  }
  chessMake(pos, m);
  if (chessInCheck(pos)) s += chessLegal(pos).length ? "+" : "#";
  chessUnmake(pos, m);
  return s;
}

/* ---------- game status ---------- */
function chessInsufficient(pos) {
  var minors = [], sq, p;
  for (sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    p = pos.b[sq] & 7;
    if (!p || p === CH_K) continue;
    if (p === CH_P || p === CH_R || p === CH_Q) return false;
    minors.push({ type: p, color: ((sq >> 4) + (sq & 7)) & 1 });
  }
  if (minors.length <= 1) return true;
  for (var i = 0; i < minors.length; i++) {
    if (minors[i].type !== CH_B || minors[i].color !== minors[0].color) return false;
  }
  return true;
}

/* keys: array of chessKey() strings of every position reached (incl. current) */
function chessStatus(pos, keys) {
  var legal = chessLegal(pos);
  var check = chessInCheck(pos);
  var r = { over: false, result: "", winner: null, check: check, legal: legal };
  if (!legal.length) {
    r.over = true;
    if (check) { r.result = "checkmate"; r.winner = pos.side ^ 1; }
    else r.result = "stalemate";
    return r;
  }
  if (chessInsufficient(pos)) { r.over = true; r.result = "insufficient"; return r; }
  if (pos.half >= 100) { r.over = true; r.result = "fifty"; return r; }
  if (keys && keys.length) {
    var cur = keys[keys.length - 1], n = 0;
    for (var i = 0; i < keys.length; i++) if (keys[i] === cur) n++;
    if (n >= 3) { r.over = true; r.result = "repetition"; return r; }
  }
  return r;
}

/* ============================================================
   BOT
   ============================================================ */
var CH_VAL = [0, 100, 320, 330, 500, 900, 0];
var CH_PST = {
  1: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5,
      0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  2: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30,
      -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30,
      -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  3: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10,
      -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10,
      -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  4: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5,
      -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  5: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10,
      -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10,
      -20,-10,-10,-5,-5,-10,-10,-20],
  6: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30,
      -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30,
      -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10,
      20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
};

/* static eval, positive = good for the side to move */
function chessEval(pos) {
  var score = 0, sq, p, type, color, idx, nonPawn = 0;
  var b = pos.b;
  for (sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    p = b[sq];
    if (p && (p & 7) !== CH_P && (p & 7) !== CH_K) nonPawn += CH_VAL[p & 7];
  }
  var endgame = nonPawn < 2600;
  for (sq = 0; sq < 128; sq++) {
    if (sq & 0x88) { sq += 7; continue; }
    p = b[sq];
    if (!p) continue;
    type = p & 7; color = p >> 3;
    idx = color ? ((sq >> 4) * 8 + (sq & 7)) : ((7 - (sq >> 4)) * 8 + (sq & 7));
    var v = CH_VAL[type];
    if (type === CH_K && endgame) {
      var dr = Math.abs((sq >> 4) - 3.5), df = Math.abs((sq & 7) - 3.5);
      v += Math.round(30 - 12 * (dr + df));
    } else {
      v += CH_PST[type][idx];
    }
    score += color ? -v : v;
  }
  return pos.side ? -score : score;
}

var chBot = { nodes: 0, stop: false, deadline: 0 };

function chessOrder(pos, moves) {
  var b = pos.b;
  for (var i = 0; i < moves.length; i++) {
    var m = moves[i], s = 0;
    if (m.c) s = 10 * CH_VAL[m.c & 7] - CH_VAL[b[m.f] & 7] / 10 + 1000;
    else if (m.fl & 1) s = 1000 + 900;
    if (m.p) s += CH_VAL[m.p];
    m.s = s;
  }
  moves.sort(function (x, y) { return y.s - x.s; });
  return moves;
}

function chessQuiesce(pos, alpha, beta, ply) {
  chBot.nodes++;
  if ((chBot.nodes & 2047) === 0 && new Date().getTime() > chBot.deadline) chBot.stop = true;
  var stand = chessEval(pos);
  if (chBot.stop || ply > 6) return stand;
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  var moves = chessOrder(pos, chessGen(pos, true)), side = pos.side;
  for (var i = 0; i < moves.length; i++) {
    chessMake(pos, moves[i]);
    if (chessAttacked(pos, pos.ksq[side], side ^ 1)) { chessUnmake(pos, moves[i]); continue; }
    var sc = -chessQuiesce(pos, -beta, -alpha, ply + 1);
    chessUnmake(pos, moves[i]);
    if (chBot.stop) return alpha;
    if (sc >= beta) return beta;
    if (sc > alpha) alpha = sc;
  }
  return alpha;
}

function chessSearch(pos, depth, alpha, beta, ply) {
  chBot.nodes++;
  if ((chBot.nodes & 2047) === 0 && new Date().getTime() > chBot.deadline) chBot.stop = true;
  if (chBot.stop) return 0;
  if (depth <= 0) return chessQuiesce(pos, alpha, beta, 0);
  var side = pos.side, moves = chessOrder(pos, chessGen(pos, false));
  var legalCount = 0;
  for (var i = 0; i < moves.length; i++) {
    chessMake(pos, moves[i]);
    if (chessAttacked(pos, pos.ksq[side], side ^ 1)) { chessUnmake(pos, moves[i]); continue; }
    legalCount++;
    var sc = -chessSearch(pos, depth - 1, -beta, -alpha, ply + 1);
    chessUnmake(pos, moves[i]);
    if (chBot.stop) return 0;
    if (sc >= beta) return beta;
    if (sc > alpha) alpha = sc;
  }
  if (!legalCount) {
    return chessAttacked(pos, pos.ksq[side], side ^ 1) ? (-30000 + ply) : 0;
  }
  return alpha;
}

/* level 1 = easy (random-ish), 2 = medium, 3 = hard */
function chessBotMove(pos, level, keys) {
  var legal = chessLegal(pos);
  if (!legal.length) return null;
  if (legal.length === 1) return legal[0];
  var i, m, sc;

  if (level <= 1) {
    /* 1-ply greedy with lots of noise: grabs free pieces sometimes, blunders a lot */
    var best = null, bestSc = -1e9;
    for (i = 0; i < legal.length; i++) {
      m = legal[i];
      chessMake(pos, m);
      sc = -chessEval(pos) + Math.random() * 260;
      chessUnmake(pos, m);
      if (sc > bestSc) { bestSc = sc; best = m; }
    }
    return best;
  }

  var maxDepth = level === 2 ? 3 : 5;
  var budget = level === 2 ? 600 : 2200;
  /* avoid walking back into positions that were already seen (stops silly repetition draws) */
  function seenPenalty(mv) {
    if (!keys || !keys.length) return 0;
    chessMake(pos, mv);
    var k = chessKey(pos), cnt = 0;
    chessUnmake(pos, mv);
    for (var q = 0; q < keys.length; q++) if (keys[q] === k) cnt++;
    return cnt * 80;
  }
  chBot.deadline = new Date().getTime() + budget;
  chBot.stop = false;
  chBot.nodes = 0;
  var chosen = legal[Math.floor(Math.random() * legal.length)];
  var side = pos.side;
  var ordered = chessOrder(pos, legal.slice());

  for (var depth = 1; depth <= maxDepth; depth++) {
    var alpha = -1e9, iterBest = null, iterScores = [];
    for (i = 0; i < ordered.length; i++) {
      m = ordered[i];
      chessMake(pos, m);
      /* medium needs EXACT root scores (noise is added below), so no root pruning for it */
      sc = -chessSearch(pos, depth - 1, -1e9, level === 2 ? 1e9 : -alpha, 1);
      chessUnmake(pos, m);
      if (chBot.stop) break;
      /* medium: a little noise so it is not identical every game */
      sc -= seenPenalty(m);
      if (level === 2) sc += Math.random() * 25;
      iterScores.push([m, sc]);
      if (sc > alpha) { alpha = sc; iterBest = m; }
    }
    if (chBot.stop) break;
    if (iterBest) {
      chosen = iterBest;
      /* search best first next iteration */
      ordered.sort(function (a, b2) {
        return (a === iterBest ? -1 : 0) - (b2 === iterBest ? -1 : 0);
      });
      if (alpha > 29000) break;
    }
  }
  return chosen;
}

/* ============================================================
   BOARD UI (shared by the bot game and the multiplayer game)
   ============================================================ */
var CH_GLYPH = ["", "♟︎", "♞︎", "♝︎", "♜︎", "♛︎", "♚︎"];

/* o: { color: function -> 0|1 (side the user controls), flip: bool,
        onMove: function(move) }  */
function chessBoard(el, o) {
  var st = { pos: null, legal: [], last: null, sel: -1, promo: null, enabled: false, check: false, hint: null };

  function glyph(p) {
    return '<span class="ch-piece ' + ((p >> 3) ? "ch-b" : "ch-w") + '">' + CH_GLYPH[p & 7] + "</span>";
  }

  function paint() {
    if (!st.pos) { el.innerHTML = ""; return; }
    var targets = {}, i;
    if (st.sel >= 0) {
      for (i = 0; i < st.legal.length; i++) if (st.legal[i].f === st.sel) targets[st.legal[i].t] = true;
    }
    var h = '<div class="chess-board">';
    for (var r = 0; r < 8; r++) {
      for (var f = 0; f < 8; f++) {
        var rank = o.flip ? r : 7 - r;
        var file = o.flip ? 7 - f : f;
        var sq = rank * 16 + file;
        var p = st.pos.b[sq];
        var cls = "ch-sq " + (((rank + file) & 1) ? "ch-light" : "ch-dark");
        if (st.sel === sq) cls += " ch-sel";
        if (st.hint && (st.hint.f === sq || st.hint.t === sq)) cls += " ch-hint";
        if (st.last && (st.last.f === sq || st.last.t === sq)) cls += " ch-last";
        if (st.check && p && (p & 7) === CH_K && (p >> 3) === st.pos.side) cls += " ch-check";
        if (targets[sq]) cls += p ? " ch-cap" : " ch-dot";
        h += '<div class="' + cls + '" data-sq="' + sq + '">' +
          (p ? glyph(p) : "") +
          (f === 0 ? '<span class="ch-rk">' + (rank + 1) + "</span>" : "") +
          (r === 7 ? '<span class="ch-fl">' + String.fromCharCode(97 + file) + "</span>" : "") +
          "</div>";
      }
    }
    h += "</div>";
    if (st.promo) {
      h += '<div class="ch-promo">';
      var col = st.pos.side;
      var types = [CH_Q, CH_R, CH_B, CH_N];
      for (i = 0; i < types.length; i++) {
        h += '<button class="ch-promo-btn" type="button" data-pt="' + types[i] + '">' +
          glyph(types[i] + (col ? 8 : 0)) + "</button>";
      }
      h += "</div>";
    }
    el.innerHTML = h;
    var cells = el.getElementsByClassName("ch-sq");
    for (i = 0; i < cells.length; i++) {
      (function (c) {
        c.onclick = function () { click(parseInt(c.getAttribute("data-sq"), 10)); };
      })(cells[i]);
    }
    var pb = el.getElementsByClassName("ch-promo-btn");
    for (i = 0; i < pb.length; i++) {
      (function (b) {
        b.onclick = function () {
          var pt = parseInt(b.getAttribute("data-pt"), 10);
          var cands = st.promo;
          st.promo = null;
          for (var k = 0; k < cands.length; k++) {
            if (cands[k].p === pt) { commit(cands[k]); return; }
          }
        };
      })(pb[i]);
    }
  }

  function commit(m) {
    st.sel = -1;
    st.promo = null;
    st.enabled = false;
    paint();
    o.onMove(m);
  }

  function click(sq) {
    if (!st.enabled || !st.pos) return;
    var mine = o.color();
    if (st.sel >= 0) {
      var cands = [];
      for (var i = 0; i < st.legal.length; i++) {
        if (st.legal[i].f === st.sel && st.legal[i].t === sq) cands.push(st.legal[i]);
      }
      if (cands.length === 1) { commit(cands[0]); return; }
      if (cands.length > 1) { st.promo = cands; paint(); return; }
    }
    st.promo = null;
    var p = st.pos.b[sq];
    if (p && (p >> 3) === mine && sq !== st.sel) {
      var has = false;
      for (var j = 0; j < st.legal.length; j++) if (st.legal[j].f === sq) { has = true; break; }
      st.sel = has ? sq : -1;
    } else st.sel = -1;
    paint();
  }

  return {
    /* legal: legal moves for st.pos (needed for click handling) */
    update: function (pos, legal, last, enabled, check) {
      st.pos = pos; st.legal = legal || []; st.last = last || null;
      st.enabled = !!enabled; st.check = !!check; st.sel = -1; st.promo = null; st.hint = null;
      paint();
    },
    setHint: function (f, t2) { st.hint = { f: f, t: t2 }; paint(); },
    setFlip: function (f) { o.flip = f; paint(); },
    setEnabled: function (e) { st.enabled = e; if (!e) { st.sel = -1; st.promo = null; } paint(); }
  };
}

function chessResultText(result, winnerColor, myColor) {
  /* returns text for the status line */
  var why = {
    checkmate: t("chessMate"), stalemate: t("chessStale"), insufficient: t("chessInsuff"),
    fifty: t("chessFifty"), repetition: t("chessRep"), resign: t("chessResign")
  }[result] || "";
  return why;
}

function chessMovesHtml(sanList) {
  var h = "";
  for (var i = 0; i < sanList.length; i += 2) {
    h += '<span class="ch-mn">' + (i / 2 + 1) + ".</span> " + esc(sanList[i]) +
      (sanList[i + 1] ? " " + esc(sanList[i + 1]) : "") + "&nbsp; ";
  }
  return h;
}

/* admin cheat: ask the engine for the best move (button only exists when the admin enabled it) */
function chessCheatHtml() {
  var on = false;
  try { on = typeof adminUnlocked === "function" && adminUnlocked() && save.cheatChess; } catch (e) {}
  return on ? '<div class="row"><button class="btn small" id="ch-cheat" type="button">BEST MOVE (admin)</button></div>' : "";
}
function chessCheatBind(getPos, getKeys, board, canAsk) {
  var b = document.getElementById("ch-cheat");
  if (!b) return;
  b.onclick = function () {
    var pos = getPos();
    if (!pos || !canAsk()) return;
    b.disabled = true;
    setTimeout(function () {
      var m = chessBotMove(pos, 3, getKeys());
      b.disabled = false;
      if (m) board.setHint(m.f, m.t);
    }, 30);
  };
}

/* ============================================================
   GAME: Chess vs bot
   ============================================================ */
function viewChess() {
  var body = mountPanel("chessName");
  var st = { level: 0, color: 0, wantColor: "w", pos: null, keys: [], san: [], last: null,
             over: true, busy: false, board: null };

  function renderStart() {
    body.innerHTML =
      '<p class="hint">' + esc(t("chessIntro")) + "</p>" +
      '<div class="ch-colors">' +
        '<span class="hint">' + esc(t("chessYouPlay")) + "</span> " +
        '<button class="btn small ch-col" type="button" data-c="w">' + esc(t("chessWhite")) + "</button> " +
        '<button class="btn small ch-col" type="button" data-c="b">' + esc(t("chessBlack")) + "</button> " +
        '<button class="btn small ch-col" type="button" data-c="r">' + esc(t("chessRandom")) + "</button>" +
      "</div>" +
      '<div class="diff-row">' +
        diff(1, t("levelEasy"), t("chessEasySub"), "20-5") +
        diff(2, t("levelMedium"), t("chessMedSub"), "70-15") +
        diff(3, t("levelHard"), t("chessHardSub"), "300-50") +
      "</div>";
    var cols = body.getElementsByClassName("ch-col");
    function markCols() {
      for (var i = 0; i < cols.length; i++) {
        cols[i].className = "btn small ch-col" + (cols[i].getAttribute("data-c") === st.wantColor ? "" : " ghost");
      }
    }
    for (var i = 0; i < cols.length; i++) {
      (function (b) {
        b.onclick = function () { st.wantColor = b.getAttribute("data-c"); markCols(); };
      })(cols[i]);
    }
    markCols();
    var btns = body.getElementsByClassName("diff-btn");
    for (var j = 0; j < btns.length; j++) {
      (function (b) {
        b.onclick = function () { start(parseInt(b.getAttribute("data-l"), 10)); };
      })(btns[j]);
    }
  }
  function diff(l, name, sub, prize) {
    return '<button class="diff-btn" type="button" data-l="' + l + '">' +
      '<div class="d-name">' + esc(name) + "</div>" +
      '<div class="d-sub">' + esc(sub) + "<br>" + esc(t("prizeWord") + " " + prize) + "</div></button>";
  }

  function start(level) {
    st.level = level;
    st.color = st.wantColor === "r" ? ri(0, 1) : (st.wantColor === "b" ? 1 : 0);
    st.pos = chessNew();
    st.keys = [chessKey(st.pos)];
    st.san = [];
    st.last = null;
    st.over = false;
    st.busy = false;
    body.innerHTML =
      '<div id="ch-board"></div>' +
      '<p class="hint" id="ch-msg"></p>' +
      '<div class="ch-moves" id="ch-moves"></div>' + chessCheatHtml() +
      '<div class="row"><button class="btn ghost" id="ch-resign" type="button">' +
        esc(t("chessResignBtn")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    st.board = chessBoard(document.getElementById("ch-board"), {
      flip: st.color === 1,
      color: function () { return st.color; },
      onMove: playerMove
    });
    document.getElementById("ch-resign").onclick = function () {
      if (st.over) return;
      finish({ over: true, result: "resign", winner: st.color ^ 1 });
    };
    chessCheatBind(function () { return st.pos; }, function () { return st.keys; }, st.board,
      function () { return !st.over && !st.busy && st.pos.side === st.color; });
    refresh();
  }

  function setMsg(s) {
    var el = document.getElementById("ch-msg");
    if (el) el.textContent = s;
  }

  function refresh() {
    var status = chessStatus(st.pos, st.keys);
    var mv = document.getElementById("ch-moves");
    if (mv) { mv.innerHTML = chessMovesHtml(st.san); mv.scrollTop = mv.scrollHeight; }
    var mineTurn = !status.over && st.pos.side === st.color;
    st.board.update(st.pos, status.legal, st.last, mineTurn && !st.busy, status.check);
    if (status.over) { finish(status); return; }
    if (mineTurn) setMsg(t("mpYourTurn") + (status.check ? " - " + t("chessCheck") : ""));
    else {
      setMsg(t("tttThinking"));
      botTurn();
    }
  }

  function applyMove(m) {
    var legal = chessLegal(st.pos);
    var san = chessSan(st.pos, m, legal);
    chessMake(st.pos, m);
    st.san.push(san);
    st.last = { f: m.f, t: m.t };
    st.keys.push(chessKey(st.pos));
  }

  function playerMove(m) {
    if (st.over) return;
    applyMove(m);
    refresh();
  }

  function botTurn() {
    if (st.busy) return;
    st.busy = true;
    setTimeout(function () {
      if (st.over) { st.busy = false; return; }
      var m = chessBotMove(st.pos, st.level, st.keys);
      st.busy = false;
      if (st.over || !m) return;
      applyMove(m);
      refresh();
    }, 250);
  }

  function finish(status) {
    st.over = true;
    st.busy = false;
    st.board.setEnabled(false);
    var rs = document.getElementById("ch-resign");
    if (rs) rs.parentNode.removeChild(rs);
    var why = chessResultText(status.result);
    var prize = 0, msg, kind;
    var L = st.level - 1;
    if (status.winner === st.color) { prize = [20, 70, 300][L]; msg = t("youWin"); kind = "good"; }
    else if (status.winner === null) { prize = [5, 15, 50][L]; msg = t("drawGame"); kind = ""; }
    else { msg = t("computerWins"); kind = "bad"; }
    setMsg("");
    feedLine(body, msg + (why ? " (" + why + ")" : ""), kind);
    if (prize) {
      var p = award(prize);
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    }
    againBtn(body, function () { viewChess(); });
  }

  renderStart();
}

/* ============================================================
   GAME: Chess (multiplayer) - host validates every move
   ============================================================ */
function viewMPChess() {
  var body = mountPanel("chessName");
  var m0 = MP.match;
  var myColor = m0 && m0.role === "B" ? 1 : 0;
  var st = { pos: null, last: null, san: [], over: false };

  body.innerHTML =
    '<p class="hint">' + esc(t("chessYouAre", { c: myColor ? t("chessBlack") : t("chessWhite") })) +
      " - vs " + esc(m0 ? m0.opp : "?") + "</p>" +
    '<div id="ch-board"></div>' +
    '<p class="hint" id="ch-msg"></p>' +
    '<div class="ch-moves" id="ch-moves"></div>' + chessCheatHtml() +
    '<div class="row"><button class="btn ghost" id="ch-resign" type="button">' +
      esc(t("chessResignBtn")) + "</button></div>" +
    '<div class="feed" id="g-feed"></div>';

  var board = chessBoard(document.getElementById("ch-board"), {
    flip: myColor === 1,
    color: function () { return myColor; },
    onMove: function (m) {
      mpSendMsg({ t: "chess", f: m.f, to: m.t, p: m.p || 0 });
    }
  });

  document.getElementById("ch-resign").onclick = function () {
    if (st.over) return;
    mpSendMsg({ t: "chess_resign" });
  };
  chessCheatBind(function () { return st.pos; }, function () { return []; }, board,
    function () { return !st.over && st.pos && st.pos.side === myColor; });

  function msg(s) {
    var el = document.getElementById("ch-msg");
    if (el) el.textContent = s;
  }

  function show(m, over) {
    st.pos = chessFromFen(m.fen);
    st.last = m.last ? { f: m.last[0], t: m.last[1] } : null;
    st.san = m.san || [];
    var legal = chessLegal(st.pos);
    var check = chessInCheck(st.pos);
    var mv = document.getElementById("ch-moves");
    if (mv) { mv.innerHTML = chessMovesHtml(st.san); mv.scrollTop = mv.scrollHeight; }
    var mine = !over && st.pos.side === myColor;
    board.update(st.pos, legal, st.last, mine, check);
    if (over) msg("");
    else msg((mine ? t("mpYourTurn") : t("mpWaitTurn")) + (check ? " - " + t("chessCheck") : ""));
  }

  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "chess_state") {
      MP.match.over = false;
      show(m, false);
    } else if (m.t === "chess_over") {
      MP.match.over = true;
      st.over = true;
      show(m, true);
      var rs = document.getElementById("ch-resign");
      if (rs && rs.parentNode) rs.parentNode.removeChild(rs);
      var why = chessResultText(m.result);
      if (why) feedLine(body, why, "");
      var kind = m.winner === null ? "draw" : (m.winner === MP.selfId ? "win" : "lose");
      mpFinish(body, kind, 60);
    }
  };
}

/* ============================================================
   HOST helpers (called from mp.js)
   ============================================================ */
function chessHostNew() {
  var pos = chessNew();
  return { pos: pos, keys: [chessKey(pos)], san: [], last: null };
}

function chessHostPayload(c) {
  return { fen: chessToFen(c.pos), last: c.last ? [c.last.f, c.last.t] : null, san: c.san };
}

/* returns { over:bool, result, winner:"a"|"b"|null } or null if the move was illegal */
function chessHostMove(match, id, m) {
  var c = match.chess;
  var color = match.a === id ? 0 : 1;
  if (c.pos.side !== color) return null;
  var legal = chessLegal(c.pos), mv = null;
  for (var i = 0; i < legal.length; i++) {
    if (legal[i].f === m.f && legal[i].t === m.to && legal[i].p === (m.p || 0)) { mv = legal[i]; break; }
  }
  if (!mv) return null;
  c.san.push(chessSan(c.pos, mv, legal));
  chessMake(c.pos, mv);
  c.last = { f: mv.f, t: mv.t };
  c.keys.push(chessKey(c.pos));
  var s = chessStatus(c.pos, c.keys);
  if (!s.over) return { over: false };
  return { over: true, result: s.result, winner: s.winner === null ? null : (s.winner === 0 ? match.a : match.b) };
}

/* export pure logic for tests (Node etc.) */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    chessNew: chessNew, chessFromFen: chessFromFen, chessToFen: chessToFen,
    chessLegal: chessLegal, chessMake: chessMake, chessUnmake: chessUnmake,
    chessStatus: chessStatus, chessKey: chessKey, chessSan: chessSan,
    chessBotMove: chessBotMove, chessInCheck: chessInCheck
  };
}

/* ==== game.js ==== */
/* ============================================================
   kocik's arcade — games + points economy (ES5, no dependencies)
   ============================================================ */

/* ---------- utils ---------- */
function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---------- i18n ---------- */
var lang = "en";
function t(key, vars) {
  var s = I18N[lang][key];
  if (s === undefined) s = key;
  if (vars) {
    for (var k in vars) {
      if (vars.hasOwnProperty(k)) {
        s = s.split("{" + k + "}").join(String(vars[k]));
      }
    }
  }
  return s;
}

/* ---------- save / points ---------- */
var SAVE_KEY = "kociks_arcade_save";
var save = null;

function loadSave() {
  try {
    var raw = localStorage.getItem(SAVE_KEY);
    var s = JSON.parse(raw);
    if (s && typeof s.points === "number") {
      if (!s.items) s.items = [];
      if (s.lastBonus === undefined) s.lastBonus = "";
      if (s.points < 0 && !s.negAllowed) s.points = 0;
      return s;
    }
  } catch (e) {}
  return { points: 100, items: [], lastBonus: "" };
}
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {}
}
function points() { return save.points; }
function owns(id) { return save.items.indexOf(id) !== -1; }
function spend(n) {
  if (save.inf && !(typeof MPD !== "undefined" && MPD.active)) return true;   /* admin: infinite points */
  if (n > save.points) return false;
  save.points -= n;
  persist();
  return true;
}
function credit(n) {
  save.points += n;
  persist();
}
function award(n) {
  if (n > 0 && owns("clover")) n = Math.round(n * 1.1);
  credit(n);
  return n;
}
function todayStr() {
  var d = new Date();
  var m = d.getMonth() + 1;
  var day = d.getDate();
  return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
}
function maybeDailyBonus() {
  if (save.lastBonus === todayStr()) return false;
  save.lastBonus = todayStr();
  credit(owns("clock") ? 100 : 50);
  return true;
}

/* ---------- shared UI ---------- */
var app = null;
var currentView = null;

function toast(msg, cls) {
  var box = document.getElementById("toast-box");
  var d = document.createElement("div");
  d.className = "toast" + (cls ? " " + cls : "");
  d.textContent = msg;
  box.appendChild(d);
  setTimeout(function () {
    if (d.parentNode) d.parentNode.removeChild(d);
  }, 3200);
}
function updateHUD() {
  document.getElementById("points-num").textContent =
    (save.inf && !(typeof MPD !== "undefined" && MPD.active)) ? "\u221E" : save.points;
  if (document.body.classList) {
    document.body.classList.toggle("golden", owns("banner"));
  }
  document.getElementById("btn-en").className = "lang-btn" + (lang === "en" ? " active" : "");
  document.getElementById("btn-pl").className = "lang-btn" + (lang === "pl" ? " active" : "");
  document.documentElement.lang = lang;
}
function showView(fn) {
  currentView = fn;
  fn();
  if (typeof MP !== "undefined" && MP.inRoom && MP.inRoom() && typeof mpSendMsg === "function") {
    try {
      var lobbyView = fn === renderMenu ||
        (typeof renderRoom !== "undefined" && fn === renderRoom) ||
        (typeof renderWaiting !== "undefined" && fn === renderWaiting);
      mpSendMsg({ t: "status", s: lobbyView ? "lobby" : "playing" });
    } catch (e) {}
  }
}
function mountPanel(nameKey) {
  app.innerHTML =
    '<div class="game-panel">' +
      '<button class="back-btn" id="back-btn" type="button">&larr; ' + esc(t("backMenu")) + "</button>" +
      '<h2 class="game-title">' + esc(t(nameKey)) + "</h2>" +
      '<div class="game-body" id="game-body"></div>' +
    "</div>";
  document.getElementById("back-btn").onclick = function () { showView(renderMenu); };
  return document.getElementById("game-body");
}
function restoreFeed(log) {
  if (!log || !log.length) return;
  var f = document.getElementById("g-feed");
  if (!f) return;
  for (var i = 0; i < log.length; i++) {
    var d = document.createElement("div");
    d.className = "feed-line" + (log[i][1] ? " " + log[i][1] : "");
    d.textContent = log[i][0];
    f.appendChild(d);
  }
}
function setBody(bodyEl, html, log) {
  bodyEl.innerHTML = html;
  restoreFeed(log);
}
function feedGlobal(bodyEl, text, cls, log) {
  var f = document.getElementById("g-feed");
  if (!f) {
    f = document.createElement("div");
    f.className = "feed";
    f.id = "g-feed";
    bodyEl.insertBefore(f, bodyEl.firstChild);
  }
  var d = document.createElement("div");
  d.className = "feed-line" + (cls ? " " + cls : "");
  d.textContent = text;
  f.appendChild(d);
  if (log) log.push([text, cls || ""]);
}
function feedLine(bodyEl, text, cls) {
  feedGlobal(bodyEl, text, cls, null);
}
function againBtn(body, fn) {
  var r = document.createElement("div");
  r.className = "row";
  var b = document.createElement("button");
  b.className = "btn";
  b.type = "button";
  b.textContent = t("playAgain");
  b.onclick = fn;
  r.appendChild(b);
  body.appendChild(r);
}
function prizeToast(p) {
  toast(t("prizeWon", { n: p }));
}

/* ============================================================
   GAME 1: Guess the Number
   ============================================================ */
function viewGuess() {
  var body = mountPanel("guessName");
  var extra = owns("extra_guess") ? 2 : 0;
  var st = { secret: 0, left: 0, max: 0, low: 1, high: 50, prize: 0, over: false };

  function renderDiff() {
    body.innerHTML =
      '<div class="diff-row">' +
        '<button class="diff-btn" type="button" data-l="1"><div class="d-name">' + esc(t("levelEasy")) +
          '</div><div class="d-sub">' + esc(t("guessEasy", { n: 8 + extra })) + "</div></button>" +
        '<button class="diff-btn" type="button" data-l="2"><div class="d-name">' + esc(t("levelMedium")) +
          '</div><div class="d-sub">' + esc(t("guessMed", { n: 7 + extra })) + "</div></button>" +
        '<button class="diff-btn" type="button" data-l="3"><div class="d-name">' + esc(t("levelHard")) +
          '</div><div class="d-sub">' + esc(t("guessHard", { n: 6 + extra })) + "</div></button>" +
      "</div>";
    var btns = body.getElementsByClassName("diff-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (idx) {
        btns[idx].onclick = function () { start(parseInt(btns[idx].getAttribute("data-l"), 10)); };
      })(i);
    }
  }

  function start(level) {
    st.high = level === 1 ? 50 : level === 2 ? 100 : 200;
    st.max = (level === 1 ? 8 : level === 2 ? 7 : 6) + extra;
    st.prize = level === 1 ? 20 : level === 2 ? 50 : 100;
    st.secret = ri(1, st.high);
    st.left = st.max;
    st.over = false;
    body.innerHTML =
      '<p class="hint">' + esc(t("thinkingLbl") + " " + st.low + " " + t("thinkingLbl2") + " " + st.high) + "</p>" +
      '<div class="row">' +
        '<input class="num-input" id="g-in" type="number" min="1" max="' + st.high + '" placeholder="' + esc(t("guessInPh")) + '">' +
        '<button class="btn" id="g-go" type="button">' + esc(t("guessBtn")) + "</button>" +
      "</div>" +
      '<p class="hint" id="g-atm"></p>' +
      '<div class="feed" id="g-feed"></div>';
    if (save.rig) feedLine(body, "rigged - the number is " + st.secret, "gold");
    document.getElementById("g-go").onclick = doGuess;
    document.getElementById("g-in").onkeydown = function (e) {
      e = e || window.event;
      if (e.keyCode === 13) doGuess();
    };
    updateAttempts();
    document.getElementById("g-in").focus();
  }

  function updateAttempts() {
    document.getElementById("g-atm").textContent = t("attemptLbl") + ": " + st.left + "/" + st.max;
  }

  function doGuess() {
    if (st.over) return;
    var inp = document.getElementById("g-in");
    var v = parseInt(inp.value, 10);
    if (isNaN(v) || v < st.low || v > st.high) {
      feedLine(body, t("guessRange", { a: st.low, b: st.high }), "bad");
      return;
    }
    st.left--;
    if (v === st.secret) {
      st.over = true;
      feedLine(body, t("guessWin", { n: st.secret }), "good");
      var p = award(st.prize);
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
      againBtn(body, function () { viewGuess(); });
      return;
    }
    var warm = Math.abs(v - st.secret) <= Math.max(5, Math.floor((st.high - st.low) / 10));
    var msg;
    if (v < st.secret) msg = warm ? t("guessLowWarm") : t("guessLow");
    else msg = warm ? t("guessHighWarm") : t("guessHigh");
    feedLine(body, msg, "bad");
    if (st.left <= 0) {
      st.over = true;
      feedLine(body, t("guessOut", { n: st.secret }), "bad");
      againBtn(body, function () { viewGuess(); });
      return;
    }
    updateAttempts();
    inp.value = "";
    inp.focus();
  }

  renderDiff();
}

/* ============================================================
   GAME 2: Tic-Tac-Toe
   ============================================================ */
var TTT_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];
function checkTTT(board) {
  for (var i = 0; i < TTT_LINES.length; i++) {
    var a = TTT_LINES[i][0], b = TTT_LINES[i][1], c = TTT_LINES[i][2];
    if (board[a] !== " " && board[a] === board[b] && board[b] === board[c]) return board[a];
  }
  for (var j = 0; j < 9; j++) if (board[j] === " ") return null;
  return "tie";
}
function findTTTWin(board, mark) {
  for (var i = 0; i < TTT_LINES.length; i++) {
    var a = TTT_LINES[i][0], b = TTT_LINES[i][1], c = TTT_LINES[i][2];
    var trio = [board[a], board[b], board[c]];
    var cnt = 0, emptyIdx = -1, ok = true;
    for (var k = 0; k < 3; k++) {
      if (trio[k] === mark) cnt++;
      else if (trio[k] === " ") emptyIdx = k;
      else ok = false;
    }
    if (ok && cnt === 2 && emptyIdx !== -1) return [a, b, c][emptyIdx];
  }
  return -1;
}
function minimaxTTT(board, maximizing, memo) {
  var key = board.join("") + "|" + (maximizing ? "1" : "0");
  if (memo[key] !== undefined) return memo[key];
  var r = checkTTT(board);
  var empties = 0, i, s;
  for (i = 0; i < 9; i++) if (board[i] === " ") empties++;
  var val;
  if (r === "O") val = 10 + empties;
  else if (r === "X") val = -10 - empties;
  else if (r === "tie") val = 0;
  else if (maximizing) {
    val = -999;
    for (i = 0; i < 9; i++) {
      if (board[i] === " ") {
        board[i] = "O";
        s = minimaxTTT(board, false, memo);
        board[i] = " ";
        if (s > val) val = s;
      }
    }
  } else {
    val = 999;
    for (i = 0; i < 9; i++) {
      if (board[i] === " ") {
        board[i] = "X";
        s = minimaxTTT(board, true, memo);
        board[i] = " ";
        if (s < val) val = s;
      }
    }
  }
  memo[key] = val;
  return val;
}
function tttMove(board, diff) {
  var free = [], i;
  for (i = 0; i < 9; i++) if (board[i] === " ") free.push(i);
  if (!free.length) return -1;
  var win = findTTTWin(board, "O");
  var block = findTTTWin(board, "X");

  if (diff === "hard") {
    var memo = {}, best = -999, bestMoves = [];
    for (i = 0; i < 9; i++) {
      if (board[i] === " ") {
        board[i] = "O";
        var s = minimaxTTT(board, false, memo);
        board[i] = " ";
        if (s > best) { best = s; bestMoves = [i]; }
        else if (s === best) bestMoves.push(i);
      }
    }
    if (bestMoves.length) return bestMoves[Math.floor(Math.random() * bestMoves.length)];
    return free[0];
  }
  if (diff === "medium") {
    if (win !== -1) return win;
    if (block !== -1) return block;
    if (board[4] === " ") return 4;
    var corners = [], cs = [0, 2, 6, 8];
    for (i = 0; i < 4; i++) if (board[cs[i]] === " ") corners.push(cs[i]);
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
    return pick(free);
  }
  /* easy */
  if (win !== -1 && Math.random() < 0.4) return win;
  return pick(free);
}

function viewTTT() {
  var body = mountPanel("tttName");
  var st = { board: null, level: 0, over: true, busy: false };

  function renderDiff() {
    body.innerHTML =
      '<p class="hint">' + esc(t("tttIntro")) + "</p>" +
      '<div class="diff-row">' +
        diffBtn(1, "levelEasy", "tttEasySub", 15) +
        diffBtn(2, "levelMedium", "tttMedSub", 50) +
        diffBtn(3, "levelHard", "tttHardSub", 250) +
      "</div>";
    var btns = body.getElementsByClassName("diff-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (idx) {
        btns[idx].onclick = function () { start(parseInt(btns[idx].getAttribute("data-l"), 10)); };
      })(i);
    }
  }
  function diffBtn(l, nameKey, subKey, prize) {
    return '<button class="diff-btn" type="button" data-l="' + l + '">' +
      '<div class="d-name">' + esc(t(nameKey)) + "</div>" +
      '<div class="d-sub">' + esc(t(subKey)) + "<br>" + esc(t("prizeWord") + " " + prize) + "</div></button>";
  }
  function start(level) {
    st.level = level;
    st.board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];
    st.over = false;
    st.busy = false;
    body.innerHTML =
      '<div class="ttt-grid" id="ttt-grid"></div>' +
      '<p class="hint" id="ttt-msg"></p>' +
      '<div class="feed" id="g-feed"></div>';
    renderBoard();
  }
  function renderBoard() {
    var g = document.getElementById("ttt-grid");
    var h = "", i;
    for (i = 0; i < 9; i++) {
      var v = st.board[i];
      var cls = v === "X" ? " x" : v === "O" ? " o" : "";
      var txt = v === " " ? String(i + 1) : v;
      h += '<button class="ttt-cell' + cls + '" type="button" data-i="' + i + '">' + txt + "</button>";
    }
    g.innerHTML = h;
    var cells = g.getElementsByClassName("ttt-cell");
    for (i = 0; i < 9; i++) {
      (function (idx) { cells[idx].onclick = function () { onCell(idx); }; })(i);
    }
  }
  function onCell(i) {
    if (st.over || st.busy) return;
    if (st.board[i] !== " ") {
      feedLine(body, t("tttTaken"), "bad");
      return;
    }
    st.board[i] = "X";
    renderBoard();
    var r = checkTTT(st.board);
    if (r) { finish(r); return; }
    st.busy = true;
    document.getElementById("ttt-msg").textContent = t("tttThinking");
    setTimeout(function () {
      var mv = tttMove(st.board, st.level === 1 ? "easy" : st.level === 2 ? "medium" : "hard");
      if (mv !== -1) st.board[mv] = "O";
      st.busy = false;
      document.getElementById("ttt-msg").textContent = "";
      renderBoard();
      var r2 = checkTTT(st.board);
      if (r2) finish(r2);
    }, 400);
  }
  function finish(r) {
    st.over = true;
    var msg, prize = 0;
    if (r === "X") { prize = [15, 50, 250][st.level - 1]; msg = t("youWin"); }
    else if (r === "O") { msg = t("computerWins"); }
    else { prize = [5, 10, 30][st.level - 1]; msg = t("drawGame"); }
    feedLine(body, msg, r === "O" ? "bad" : "good");
    if (prize) {
      var p = award(prize);
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    }
    againBtn(body, function () { viewTTT(); });
  }

  renderDiff();
}

/* ============================================================
   GAME 3: Rock Paper Scissors
   ============================================================ */
function viewRPS() {
  var body = mountPanel("rpsName");
  var st = { bet: 0, you: 0, cpu: 0, over: false };

  function renderBet() {
    var max = points();
    var h = '<p class="hint">' + esc(t("rpsRule")) + "</p>";
    if (max > 0) {
      h += '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="rps-bet" type="number" min="0" max="' + max + '" value="10"></div>';
    } else {
      h += '<p class="hint">' + esc(t("freeNote")) + "</p>";
    }
    h += '<div class="row"><button class="btn" id="rps-go" type="button">' + esc(t("startBtn")) + "</button></div>";
    body.innerHTML = h;
    document.getElementById("rps-go").onclick = function () {
      var b = 0;
      if (max > 0) {
        b = parseInt(document.getElementById("rps-bet").value, 10);
        if (isNaN(b) || b < 0) b = 0;
        if (b > max) b = max;
        if (b > 0) spend(b);
      }
      st.bet = b;
      st.you = 0;
      st.cpu = 0;
      st.over = false;
      renderGame();
    };
  }

  function renderGame() {
    body.innerHTML =
      '<div class="rps-score" id="rps-score"></div>' +
      '<div class="rps-row">' +
        '<button class="rps-btn" type="button" data-m="r" title="' + esc(t("rpsRock")) + '"' + esc(t("rpsRock")) + '</button>' +
        '<button class="rps-btn" type="button" data-m="p" title="' + esc(t("rpsPaper")) + '"' + esc(t("rpsPaper")) + '</button>' +
        '<button class="rps-btn" type="button" data-m="s" title="' + esc(t("rpsScissors")) + '">' + esc(t("rpsScissors")) + '</button>' +
      "</div>" +
      '<p class="hint center">' + esc(t("rpsRock") + " · " + t("rpsPaper") + " · " + t("rpsScissors")) + "</p>" +
      (st.bet ? '<p class="prize-line">' + esc(t("stakeSet", { n: st.bet })) + "</p>" : "") +
      '<div class="feed" id="g-feed"></div>';
    updateScore();
    var btns = body.getElementsByClassName("rps-btn");
    for (var i = 0; i < 3; i++) {
      (function (idx) {
        btns[idx].onclick = function () { round(btns[idx].getAttribute("data-m")); };
      })(i);
    }
  }

  function updateScore() {
    document.getElementById("rps-score").textContent = t("rpsScore", { a: st.you, b: st.cpu });
  }

  function round(m) {
    if (st.over) return;
    var moves = { r: t("rpsRock"), p: t("rpsPaper"), s: t("rpsScissors") };
    var cm = pick(["r", "p", "s"]);
    if (save.rig) cm = m === "r" ? "s" : m === "p" ? "r" : "p";
    feedLine(body, t("rpsYouPlayed", { a: moves[m], b: moves[cm] }), "");
    if (m === cm) {
      feedLine(body, t("rpsTie"), "");
    } else if ((m === "r" && cm === "s") || (m === "p" && cm === "r") || (m === "s" && cm === "p")) {
      st.you++;
      feedLine(body, t("rpsRoundYou"), "good");
    } else {
      st.cpu++;
      feedLine(body, t("rpsRoundCpu"), "bad");
    }
    updateScore();
    if (st.you === 3 || st.cpu === 3) finish();
  }

  function finish() {
    st.over = true;
    if (st.you === 3) {
      feedLine(body, t("rpsMatchYou", { a: st.you, b: st.cpu }), "good");
      if (st.bet) {
        credit(st.bet * 2);
        feedLine(body, t("stakeDouble", { n: st.bet, p: st.bet }), "gold");
        prizeToast(st.bet);
        updateHUD();
      }
    } else {
      feedLine(body, t("rpsMatchCpu", { a: st.you, b: st.cpu }), "bad");
      if (st.bet) feedLine(body, t("stakeLost", { n: st.bet }), "bad");
    }
    againBtn(body, function () { viewRPS(); });
  }

  renderBet();
}

/* ============================================================
   GAME 4: Hangman
   ============================================================ */
var HANG_WORDS = {
  en: ["PYTHON", "HANGMAN", "KEYBOARD", "TERMINAL", "COMPILER",
       "PIXEL", "ROBOT", "GALAXY", "PUZZLE", "VARIABLE",
       "FUNCTION", "CAPTAIN", "JUNGLE", "MYSTERY", "ORACLE"],
  pl: ["PAJĄK", "KOMPUTER", "KLAWIATURA", "MYSZKA", "PLANETA",
       "TYGRYS", "WODA", "ZAMEK", "SKARB", "ZIMA",
       "KSIĘŻYC", "ROBOT", "KOLOR", "SZAFA", "OGRÓD"]
};
function hangAlphabet() {
  return lang === "pl" ? "AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}

function viewHangman() {
  var body = mountPanel("hangName");
  var st = { word: "", guessed: {}, wrong: 0, helmet: false, over: false };

  function start() {
    st.word = pick(HANG_WORDS[lang] || HANG_WORDS.en);
    st.guessed = {};
    st.wrong = 0;
    st.helmet = owns("helmet");
    st.over = false;
    body.innerHTML =
      '<p class="hint">' + esc(t("hangRule")) + (st.helmet ? " " + esc(t("hangHelmetNote")) : "") + "</p>" +
      '<div class="hang-wrap">' +
        '<svg class="hang-svg" id="hang-svg" viewBox="0 0 150 170" width="150" height="170"></svg>' +
        '<div class="hang-side">' +
          '<div class="hang-word" id="hang-word"></div>' +
          '<p class="hint" id="hang-left"></p>' +
          '<div class="kbd" id="hang-kbd"></div>' +
        "</div>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    renderKbd();
    renderState();
  }

  function renderKbd() {
    var alpha = hangAlphabet(), i;
    var h = "";
    for (i = 0; i < alpha.length; i++) {
      var c = alpha.charAt(i);
      h += '<button class="kbd-btn" type="button" data-c="' + c + '"' +
        (st.guessed[c] || st.over ? " disabled" : "") + ">" + c + "</button>";
    }
    var kbd = document.getElementById("hang-kbd");
    kbd.innerHTML = h;
    var btns = kbd.getElementsByClassName("kbd-btn");
    for (i = 0; i < btns.length; i++) {
      (function (idx) {
        btns[idx].onclick = function () { guess(btns[idx].getAttribute("data-c")); };
      })(i);
    }
  }

  function wordHtml() {
    var out = [];
    for (var i = 0; i < st.word.length; i++) {
      var ch = st.word.charAt(i);
      out.push(st.guessed[ch] ? ch : "_");
    }
    return out.join(" ");
  }

  function renderState() {
    document.getElementById("hang-word").textContent = wordHtml();
    document.getElementById("hang-left").textContent = t("hangLeft") + " " + (6 - st.wrong);
    drawGallows();
  }

  function drawGallows() {
    var s = '<rect x="5" y="155" width="130" height="6" fill="#f2f2f2"/>' +
      '<rect x="24" y="14" width="6" height="142" fill="#f2f2f2"/>' +
      '<rect x="24" y="14" width="72" height="6" fill="#f2f2f2"/>' +
      '<rect x="90" y="14" width="6" height="18" fill="#f2f2f2"/>';
    if (st.wrong >= 1) s += '<circle cx="93" cy="48" r="15" fill="none" stroke="#ffffff" stroke-width="4"/>';
    if (st.wrong >= 2) s += '<line x1="93" y1="63" x2="93" y2="108" stroke="#ffffff" stroke-width="5"/>';
    if (st.wrong >= 3) s += '<line x1="93" y1="74" x2="67" y2="94" stroke="#ffffff" stroke-width="5"/>';
    if (st.wrong >= 4) s += '<line x1="93" y1="74" x2="119" y2="94" stroke="#ffffff" stroke-width="5"/>';
    if (st.wrong >= 5) s += '<line x1="93" y1="108" x2="71" y2="138" stroke="#ffd700" stroke-width="5"/>';
    if (st.wrong >= 6) s += '<line x1="93" y1="108" x2="115" y2="138" stroke="#ffd700" stroke-width="5"/>';
    document.getElementById("hang-svg").innerHTML = s;
  }

  function guess(c) {
    if (st.over || st.guessed[c]) return;
    st.guessed[c] = true;
    if (st.word.indexOf(c) === -1) {
      if (st.helmet) {
        st.helmet = false;
        feedLine(body, t("hangHelmetUsed", { l: c }), "gold");
      } else {
        st.wrong++;
        feedLine(body, t("hangNoLetter", { l: c }), "bad");
      }
    }
    renderKbd();
    renderState();
    var solved = true;
    for (var i = 0; i < st.word.length; i++) {
      if (!st.guessed[st.word.charAt(i)]) solved = false;
    }
    if (solved) {
      st.over = true;
      feedLine(body, t("hangWin", { w: st.word }), "good");
      var p = award(30);
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
      renderKbd();
      againBtn(body, function () { viewHangman(); });
      return;
    }
    if (st.wrong >= 6) {
      st.over = true;
      feedLine(body, t("hangLose", { w: st.word }), "bad");
      renderKbd();
      againBtn(body, function () { viewHangman(); });
    }
  }

  start();
}

/* ============================================================
   GAME 5: Memory Match
   ============================================================ */
function viewMemory() {
  var body = mountPanel("memName");
  var SYMS = ["@", "#", "$", "%", "&", "*", "+", "="];
  var st = { deck: [], up: [], found: [], moves: 0, sel: -1, lock: false, over: false };

  function start() {
    st.deck = shuffle(SYMS.concat(SYMS));
    st.up = [];
    st.found = [];
    for (var i = 0; i < 16; i++) {
      st.up.push(false);
      st.found.push(false);
    }
    st.moves = 0;
    st.sel = -1;
    st.lock = false;
    st.over = false;
    body.innerHTML =
      '<p class="hint" id="mem-info"></p>' +
      '<div class="mem-grid" id="mem-grid"></div>' +
      '<div class="feed" id="g-feed"></div>';
    render();
  }

  function render() {
    document.getElementById("mem-info").textContent =
      t("memTitle") + "   " + t("memMoves") + " " + st.moves;
    var g = document.getElementById("mem-grid");
    var h = "", i;
    for (i = 0; i < 16; i++) {
      var visible = st.found[i] || st.up[i];
      var cls = "mem-tile" + (visible ? " up" : "") + (st.found[i] ? " matched" : "");
      h += '<button class="' + cls + '" type="button" data-i="' + i + '">' +
        (visible ? esc(st.deck[i]) : "?") + "</button>";
    }
    g.innerHTML = h;
    var tiles = g.getElementsByClassName("mem-tile");
    for (i = 0; i < 16; i++) {
      (function (idx) { tiles[idx].onclick = function () { onTile(idx); }; })(i);
    }
  }

  function onTile(i) {
    if (st.over || st.lock || st.up[i]) return;
    if (st.sel === -1) {
      st.up[i] = true;
      st.sel = i;
      render();
      return;
    }
    var a = st.sel, b = i;
    st.up[i] = true;
    st.moves++;
    st.sel = -1;
    if (st.deck[a] === st.deck[b]) {
      st.found[a] = true;
      st.found[b] = true;
      render();
      feedLine(body, t("memMatch", { s: st.deck[a] }), "good");
      var done = true;
      for (var k = 0; k < 16; k++) if (!st.found[k]) done = false;
      if (done) {
        st.over = true;
        feedLine(body, t("memWin", { n: st.moves }), "good");
        var p = award(40);
        feedLine(body, t("prizeWon", { n: p }), "gold");
        prizeToast(p);
        updateHUD();
        againBtn(body, function () { viewMemory(); });
      }
      return;
    }
    render();
    feedLine(body, t("memNoMatch", { a: a + 1, b: b + 1, s1: st.deck[a], s2: st.deck[b] }), "");
    st.lock = true;
    setTimeout(function () {
      st.up[a] = false;
      st.up[b] = false;
      st.lock = false;
      render();
    }, 750);
  }

  start();
}

/* ============================================================
   GAME 6: Higher or Lower
   ============================================================ */
var SUIT_POOL = ["\u2665", "\u2666", "\u2663", "\u2660"];
function cardRankName(rank) {
  if (rank === 1) return t("ace");
  if (rank === 11) return t("jack");
  if (rank === 12) return t("queen");
  if (rank === 13) return t("king");
  return String(rank);
}
function cardIsRed(suit) {
  return suit === "\u2665" || suit === "\u2666";
}
function cardHtml(rank, suit, extraCls) {
  return '<div class="pcard ' + (cardIsRed(suit) ? "red" : "") + (extraCls ? " " + extraCls : "") + '">' +
    '<div class="p-rank">' + esc(cardRankName(rank)) + "</div>" +
    '<div class="p-suit">' + suit + "</div></div>";
}

function viewHilo() {
  var body = mountPanel("hiloName");
  var st = { bet: 0, card: 0, suit: "", next: 0, nextSuit: "", streak: 0, over: false, log: [] };
  function fb(text, cls) { feedGlobal(body, text, cls, st.log); }

  function renderBet() {
    st.log = [];
    var max = points();
    var h = '<p class="hint">' + esc(t("hiloRule")) + "</p>";
    if (max > 0) {
      h += '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="h-bet" type="number" min="0" max="' + max + '" value="10"></div>';
    } else {
      h += '<p class="hint">' + esc(t("freeNote")) + "</p>";
    }
    h += '<div class="row"><button class="btn" id="h-go" type="button">' + esc(t("startBtn")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    body.innerHTML = h;
    document.getElementById("h-go").onclick = function () {
      var b = 0;
      if (max > 0) {
        b = parseInt(document.getElementById("h-bet").value, 10);
        if (isNaN(b) || b < 0) b = 0;
        if (b > max) b = max;
        if (b > 0) spend(b);
        updateHUD();
      }
      st.bet = b;
      st.streak = 0;
      st.over = false;
      st.card = ri(1, 13);
      st.suit = pick(SUIT_POOL);
      st.log = [];
      if (b) fb(t("hiloStake", { n: b }), "gold");
      renderGuess();
    };
  }

  function renderGuess() {
    setBody(body,
      '<p class="hint">' + esc(t("hiloCurrent")) + "</p>" +
      '<div class="hilo-cards">' + cardHtml(st.card, st.suit) + "</div>" +
      '<div class="hilo-actions">' +
        '<button class="btn" id="h-up" type="button">&#9650; ' + esc(t("hiloH")) + "</button>" +
        '<button class="btn alt" id="h-down" type="button">&#9660; ' + esc(t("hiloL")) + "</button>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>', st.log);
    document.getElementById("h-up").onclick = function () { doGuess("h"); };
    document.getElementById("h-down").onclick = function () { doGuess("l"); };
  }

  function renderDecide() {
    setBody(body,
      '<div class="hilo-cards">' +
        cardHtml(st.card, st.suit) + cardHtml(st.next, st.nextSuit) +
      "</div>" +
      '<p class="hint center">' + esc(t("hiloNext")) + " " + esc(cardRankName(st.next)) + "</p>" +
      '<div class="hilo-actions">' +
        '<button class="btn" id="h-keep" type="button">' + esc(t("hiloKeep")) + "</button>" +
        (st.bet ? '<button class="btn gold" id="h-cash" type="button">' +
          esc(t("hiloCashNow", { n: st.bet * (st.streak + 1) })) + "</button>" : "") +
      "</div>" +
      '<div class="feed" id="g-feed"></div>', st.log);
    document.getElementById("h-keep").onclick = function () {
      st.card = st.next;
      st.suit = st.nextSuit;
      renderGuess();
    };
    var cash = document.getElementById("h-cash");
    if (cash) cash.onclick = cashOut;
  }

  function doGuess(dir) {
    if (st.over) return;
    st.next = ri(1, 13);
    if (save.rig) st.next = dir === "h" ? (st.card < 13 ? st.card + 1 : st.card)
                                        : (st.card > 1 ? st.card - 1 : st.card);
    st.nextSuit = pick(SUIT_POOL);
    if (st.next === st.card) {
      fb(t("hiloPush", { n: st.streak }), "");
      renderDecide();
      return;
    }
    var isHigher = st.next > st.card;
    if ((dir === "h") === isHigher) {
      st.streak++;
      fb(t("hiloCorrect", { n: st.streak }), "good");
      renderDecide();
    } else {
      st.over = true;
      fb(t("hiloWrong", { n: st.streak }), "bad");
      if (st.bet) fb(t("stakeLost", { n: st.bet }), "bad");
      againBtn(body, function () { viewHilo(); });
    }
  }

  function cashOut() {
    if (st.over) return;
    st.over = true;
    if (st.bet) {
      var winnings = st.bet * (st.streak + 1);
      credit(winnings);
      fb(t("hiloCashed", { n: winnings, p: winnings - st.bet }), "gold");
      prizeToast(winnings - st.bet);
      updateHUD();
    } else {
      fb(t("hiloFinish", { n: st.streak }), "good");
    }
    againBtn(body, function () { viewHilo(); });
  }

  renderBet();
}

/* ============================================================
   GAME 7: Math Quiz
   ============================================================ */
function makeMathQuestion(level) {
  var op, a, b, ans, tmp;
  if (level === 1) {
    op = pick(["+", "-"]);
    a = ri(1, 20);
    b = ri(1, 20);
    if (op === "-" && b > a) { tmp = a; a = b; b = tmp; }
    ans = op === "+" ? a + b : a - b;
  } else if (level === 2) {
    op = pick(["+", "-", "*"]);
    if (op === "*") {
      a = ri(2, 12);
      b = ri(2, 12);
      ans = a * b;
    } else {
      a = ri(10, 99);
      b = ri(10, 99);
      if (op === "-" && b > a) { tmp = a; a = b; b = tmp; }
      ans = op === "+" ? a + b : a - b;
    }
  } else if (level === 3) {
    op = pick(["-", "*", "/"]);
    if (op === "/") {
      b = ri(2, 12);
      ans = ri(2, 12);
      a = b * ans;
    } else if (op === "*") {
      a = ri(11, 25);
      b = ri(11, 25);
      ans = a * b;
    } else {
      a = ri(100, 999);
      b = ri(100, 999);
      if (b > a) { tmp = a; a = b; b = tmp; }
      ans = a - b;
    }
  } else {
    op = pick(["*", "/", "-", "+"]);
    if (op === "*") {
      a = ri(11, 99);
      b = ri(11, 99);
      ans = a * b;
    } else if (op === "/") {
      b = ri(12, 40);
      ans = ri(3, 30);
      a = b * ans;
    } else if (op === "-") {
      a = ri(500, 999);
      b = ri(100, 499);
      ans = a - b;
    } else {
      a = ri(200, 999);
      b = ri(200, 999);
      ans = a + b;
    }
  }
  return { text: a + " " + op + " " + b, ans: ans };
}

function viewMath() {
  var body = mountPanel("mathName");
  var st = { level: 0, i: 0, score: 0, rate: 0, q: null, wrong: [], log: [] };
  function fb(text, cls) { feedGlobal(body, text, cls, st.log); }

  function renderDiff() {
    body.innerHTML =
      '<div class="diff-row">' +
        diffBtn(1, "mathEasy", 3) +
        diffBtn(2, "mathMed", 6) +
        diffBtn(3, "mathHard", 10) +
        diffBtn(4, "mathExpert", 15) +
      "</div>";
    var btns = body.getElementsByClassName("diff-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (idx) {
        btns[idx].onclick = function () { start(parseInt(btns[idx].getAttribute("data-l"), 10)); };
      })(i);
    }
  }
  function diffBtn(l, key, rate) {
    return '<button class="diff-btn" type="button" data-l="' + l + '">' +
      '<div class="d-name">' + esc(t(key)) + "</div>" +
      '<div class="d-sub">' + esc(t("mathPer", { n: rate })) + "</div></button>";
  }

  function start(level) {
    st.level = level;
    st.rate = [3, 6, 10, 15][level - 1];
    if (owns("calc")) st.rate *= 2;
    st.i = 0;
    st.score = 0;
    st.wrong = [];
    st.log = [];
    nextQ();
  }

  function nextQ() {
    if (st.i >= 10) { finish(); return; }
    st.q = makeMathQuestion(st.level);
    setBody(body,
      '<p class="hint">' + esc(t("mathQ", { a: st.i + 1, b: 10 })) + " " + esc(t("mathPer", { n: st.rate })) + "</p>" +
      '<div class="math-q">' + esc(st.q.text) + " = ?</div>" +
      '<div class="row">' +
        '<input class="num-input" id="mq-in" type="number" placeholder="' + esc(t("mathAnswer")) + '">' +
        '<button class="btn" id="mq-go" type="button">' + esc(t("mathGo")) + "</button>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>', st.log);
    document.getElementById("mq-go").onclick = check;
    document.getElementById("mq-in").onkeydown = function (e) {
      e = e || window.event;
      if (e.keyCode === 13) check();
    };
    document.getElementById("mq-in").focus();
  }

  function check() {
    var inp = document.getElementById("mq-in");
    var v = parseInt(inp.value, 10);
    if (isNaN(v)) {
      fb(t("mathRange"), "bad");
      return;
    }
    if (v === st.q.ans) {
      st.score++;
      fb(t("mathCorrect"), "good");
    } else {
      st.wrong.push(st.q.text + " = " + st.q.ans);
      fb(t("mathWrong", { n: st.q.ans }), "bad");
    }
    st.i++;
    nextQ();
  }

  function finish() {
    setBody(body,
      '<div class="big" id="m-score"></div>' +
      '<div class="feed" id="g-feed"></div>', st.log);
    document.getElementById("m-score").textContent = t("mathScore", { a: st.score, b: 10 });
    fb(t("mathScore", { a: st.score, b: 10 }), st.score === 10 ? "good" : "");
    if (st.score === 10) fb(t("mathPerfect"), "good");
    if (st.wrong.length) {
      fb(t("mathMissed"), "bad");
      for (var i = 0; i < st.wrong.length; i++) fb(st.wrong[i], "bad");
    }
    if (st.score > 0) {
      var p = award(st.rate * st.score);
      fb(t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    }
    againBtn(body, function () { viewMath(); });
  }

  renderDiff();
}

/* ============================================================
   GAME 8: Minesweeper
   ============================================================ */
function viewMines() {
  var body = mountPanel("minesName");
  var st = null;

  function renderDiff() {
    body.innerHTML =
      '<div class="diff-row">' +
        diffBtn(1, "minesEasy") +
        diffBtn(2, "minesMed") +
        diffBtn(3, "minesHard") +
      "</div>" +
      '<p class="hint">' + esc(t("minesHelp")) + "</p>";
    var btns = body.getElementsByClassName("diff-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (idx) {
        btns[idx].onclick = function () { start(parseInt(btns[idx].getAttribute("data-l"), 10)); };
      })(i);
    }
  }
  function diffBtn(l, key) {
    return '<button class="diff-btn" type="button" data-l="' + l + '">' +
      '<div class="d-name">' + esc(t(key)) + "</div></button>";
  }

  function start(level) {
    var cfg = [[6, 5, 60], [8, 10, 120], [10, 20, 200]][level - 1];
    st = {
      size: cfg[0], mineCount: cfg[1], prize: cfg[2],
      mine: [], nums: [], rev: [], flg: [],
      first: true, over: false, flagMode: false, hitIdx: -1, level: level
    };
    var n = st.size * st.size, i;
    for (i = 0; i < n; i++) {
      st.mine.push(false);
      st.nums.push(0);
      st.rev.push(false);
      st.flg.push(false);
    }
    body.innerHTML =
      '<div class="row">' +
        '<button class="btn ghost small flag-toggle" id="ms-flag" type="button">[F] ' + esc(t("minesFlag")) + "</button>" +
        '<button class="btn ghost small" id="ms-new" type="button">' + esc(t("minesNew")) + "</button>" +
      "</div>" +
      '<p class="hint">' + esc(t("minesHelp")) + "</p>" +
      '<div class="ms-grid" id="ms-grid"></div>' +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("ms-flag").onclick = function () {
      st.flagMode = !st.flagMode;
      this.className = "btn small flag-toggle" + (st.flagMode ? " on" : "");
    };
    document.getElementById("ms-new").onclick = function () { start(level); };
    render();
  }

  function placeMines(safe) {
    var spots = [], i;
    for (i = 0; i < st.size * st.size; i++) if (i !== safe) spots.push(i);
    shuffle(spots);
    for (i = 0; i < st.mineCount; i++) st.mine[spots[i]] = true;
    for (i = 0; i < st.size * st.size; i++) {
      if (st.mine[i]) { st.nums[i] = -1; continue; }
      var r = Math.floor(i / st.size), c = i % st.size, cnt = 0;
      for (var dr = -1; dr <= 1; dr++) {
        for (var dc = -1; dc <= 1; dc++) {
          var rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < st.size && cc >= 0 && cc < st.size && st.mine[rr * st.size + cc]) cnt++;
        }
      }
      st.nums[i] = cnt;
    }
  }

  function flood(startIdx) {
    var stack = [startIdx];
    while (stack.length) {
      var i = stack.pop();
      if (i < 0 || i >= st.size * st.size) continue;
      if (st.rev[i] || st.flg[i]) continue;
      st.rev[i] = true;
      if (st.nums[i] === 0) {
        var r = Math.floor(i / st.size), c = i % st.size;
        for (var dr = -1; dr <= 1; dr++) {
          for (var dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            var rr = r + dr, cc = c + dc;
            if (rr >= 0 && rr < st.size && cc >= 0 && cc < st.size) stack.push(rr * st.size + cc);
          }
        }
      }
    }
  }

  function render() {
    var g = document.getElementById("ms-grid");
    g.style.gridTemplateColumns = "repeat(" + st.size + ", 1fr)";
    g.style.maxWidth = (st.size * 38) + "px";
    var h = "", i;
    for (i = 0; i < st.size * st.size; i++) {
      var cls = "ms-cell", txt = "";
      if (st.rev[i]) {
        cls += " open";
        if (st.mine[i]) {
          cls += i === st.hitIdx ? " hit" : " mine";
          txt = "*";
        } else if (st.nums[i] > 0) {
          cls += " n" + st.nums[i];
          txt = String(st.nums[i]);
        }
      } else if (st.flg[i]) {
        txt = "F";
      }
      h += '<button class="' + cls + '" type="button" data-i="' + i + '">' + txt + "</button>";
    }
    g.innerHTML = h;
    var cells = g.getElementsByClassName("ms-cell");
    for (i = 0; i < cells.length; i++) {
      (function (idx) {
        cells[idx].onclick = function () { cellClick(idx, false); };
        cells[idx].oncontextmenu = function (e) {
          e = e || window.event;
          if (e.preventDefault) e.preventDefault();
          cellClick(idx, true);
          return false;
        };
      })(i);
    }
  }

  function cellClick(i, forceFlag) {
    if (st.over) return;
    if (forceFlag || st.flagMode) {
      if (st.rev[i]) return;
      st.flg[i] = !st.flg[i];
      render();
      return;
    }
    if (st.flg[i] || st.rev[i]) return;
    if (st.first) {
      placeMines(i);
      st.first = false;
      if (owns("detector")) {
        for (var mi = 0; mi < st.mine.length; mi++) {
          if (st.mine[mi]) { st.flg[mi] = true; break; }
        }
      }
    }
    if (st.mine[i]) {
      st.over = true;
      st.hitIdx = i;
      for (var k = 0; k < st.size * st.size; k++) if (st.mine[k]) st.rev[k] = true;
      render();
      feedLine(body, t("minesBoom"), "bad");
      againBtn(body, function () { start(st.level); });
      return;
    }
    flood(i);
    render();
    var done = true;
    for (var k2 = 0; k2 < st.size * st.size; k2++) {
      if (!st.mine[k2] && !st.rev[k2]) done = false;
    }
    if (done) {
      st.over = true;
      feedLine(body, t("minesWin"), "good");
      var p = award(st.prize);
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
      againBtn(body, function () { start(st.level); });
    }
  }

  renderDiff();
}

/* ============================================================
   GAME 9: Blackjack
   ============================================================ */
var BJ_RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
var SUIT_SYM = { Hearts: "\u2665", Diamonds: "\u2666", Clubs: "\u2663", Spades: "\u2660" };

function bjValue(hand) {
  var total = 0, aces = 0, i;
  for (i = 0; i < hand.length; i++) {
    var r = hand[i].r;
    if (r === "A") { total += 11; aces++; }
    else if (r === "J" || r === "Q" || r === "K") total += 10;
    else total += parseInt(r, 10);
  }
  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }
  return total;
}

function viewBJ() {
  var body = mountPanel("bjName");
  var st = { bet: 0, player: [], dealer: [], wins: 0, losses: 0, over: false, revealed: false, log: [] };
  function fb(text, cls) { feedGlobal(body, text, cls, st.log); }

  function draw() { return { r: pick(BJ_RANKS), s: pick(["Hearts", "Diamonds", "Clubs", "Spades"]) }; }

  function handHtml(hand, hideFirst) {
    var h = "";
    for (var i = 0; i < hand.length; i++) {
      if (i === 0 && hideFirst) {
        h += '<div class="bcard hole">?</div>';
      } else {
        var red = hand[i].s === "Hearts" || hand[i].s === "Diamonds";
        h += '<div class="bcard' + (red ? " red" : "") + '">' + hand[i].r + SUIT_SYM[hand[i].s] + "</div>";
      }
    }
    return h;
  }

  function renderBet() {
    st.log = [];
    var max = points();
    var h = '<p class="hint">' + esc(t("bjRule")) + "</p>";
    if (max > 0) {
      h += '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="bj-bet" type="number" min="0" max="' + max + '" value="10"></div>';
    } else {
      h += '<p class="hint">' + esc(t("freeNote")) + "</p>";
    }
    h += '<div class="row"><button class="btn" id="bj-go" type="button">' + esc(t("bjDeal")) + "</button></div>" +
      '<p class="hint" id="bj-record"></p>' +
      '<div class="feed" id="g-feed"></div>';
    body.innerHTML = h;
    updateRecord();
    document.getElementById("bj-go").onclick = function () {
      var b = 0;
      if (max > 0) {
        b = parseInt(document.getElementById("bj-bet").value, 10);
        if (isNaN(b) || b < 0) b = 0;
        if (b > max) b = max;
        if (b > 0) spend(b);
        updateHUD();
      }
      st.bet = b;
      deal();
    };
  }

  function updateRecord() {
    var el = document.getElementById("bj-record");
    if (el) el.textContent = t("bjRecord", { a: st.wins, b: st.losses });
  }

  function deal() {
    st.player = [draw(), draw()];
    st.dealer = [draw(), draw()];
    st.over = false;
    st.revealed = false;
    st.log = [];
    if (st.bet) fb(t("bjStake", { n: st.bet }), "gold");
    if (bjValue(st.player) === 21) {
      st.revealed = true;
      if (bjValue(st.dealer) === 21) settle("push");
      else settle("natural");
      return;
    }
    renderTable(true);
  }

  function renderTable(hitStand) {
    var h =
      '<div class="bj-table">' +
        '<div class="bj-row-label">' + esc(t("bjDealer")) +
          (st.revealed ? " (" + bjValue(st.dealer) + ")" : " (" + esc(t("bjHole")) + ")") + "</div>" +
        '<div class="bj-hand">' + handHtml(st.dealer, !st.revealed) + "</div>" +
        '<div class="bj-row-label">' + esc(t("bjYou")) + " (" + bjValue(st.player) + ")</div>" +
        '<div class="bj-hand">' + handHtml(st.player, false) + "</div>" +
        '<p class="hint" id="bj-record"></p>';
    if (hitStand) {
      h += '<div class="row">' +
        '<button class="btn" id="bj-hit" type="button">' + esc(t("bjHit")) + "</button>" +
        '<button class="btn alt" id="bj-stand" type="button">' + esc(t("bjStand")) + "</button>" +
        "</div>";
    }
    h += '<div class="feed" id="g-feed"></div></div>';
    setBody(body, h, st.log);
    updateRecord();
    if (hitStand) {
      document.getElementById("bj-hit").onclick = hit;
      document.getElementById("bj-stand").onclick = stand;
    }
  }

  function hit() {
    if (st.over) return;
    st.player.push(draw());
    if (bjValue(st.player) >= 21) {
      renderTable(false);
      stand();
      return;
    }
    renderTable(true);
  }

  function stand() {
    if (st.over) return;
    st.revealed = true;
    while (bjValue(st.dealer) < 17) st.dealer.push(draw());
    renderTable(false);
    var pt = bjValue(st.player), dt = bjValue(st.dealer);
    if (pt > 21) settle("lose");
    else if (dt > 21) settle("win");
    else if (pt > dt) settle("win");
    else if (pt < dt) settle("lose");
    else settle("push");
  }

  function settle(outcome) {
    if (save.rig && outcome !== "natural" && bjValue(st.player) <= 21) outcome = "win";
    st.over = true;
    st.revealed = true;
    renderTable(false);
    var pt = bjValue(st.player), dt = bjValue(st.dealer);
    if (outcome === "natural") {
      st.wins++;
      fb(t("bjNatural"), "good");
      if (st.bet) {
        credit(st.bet * 3);
        fb(t("bjNaturalPay", { n: st.bet * 2 }), "gold");
        prizeToast(st.bet * 2);
        updateHUD();
      }
    } else if (outcome === "win") {
      st.wins++;
      if (dt > 21) fb(t("bjBustDeal"), "good");
      if (st.bet) {
        credit(st.bet * 2);
        fb(t("bjWinPay", { n: st.bet }), "gold");
        prizeToast(st.bet);
        updateHUD();
      } else if (dt <= 21) {
        fb(t("bjWinFree"), "good");
      }
    } else if (outcome === "push") {
      if (pt === 21 && dt === 21) fb(t("bjNaturalBoth"), "");
      if (st.bet) {
        credit(st.bet);
        fb(t("bjPush"), "");
      } else {
        fb(t("bjPushFree"), "");
      }
    } else {
      st.losses++;
      if (pt > 21) fb(t("bjBustYou"), "bad");
      if (st.bet) fb(t("bjLoseStake", { n: st.bet }), "bad");
      else fb(t("bjLoseFree"), "bad");
    }
    if (pt <= 21 && dt <= 21) fb(t("bjFinal", { a: pt, b: dt }), "");
    updateRecord();
    var r = document.createElement("div");
    r.className = "row";
    var b = document.createElement("button");
    b.className = "btn";
    b.type = "button";
    b.textContent = t("bjAgain");
    b.onclick = renderBet;
    r.appendChild(b);
    body.appendChild(r);
  }

  renderBet();
}

/* ============================================================
   GAME 10: Roulette
   ============================================================ */
var RLT_RED = {
  1: 1, 3: 1, 5: 1, 7: 1, 9: 1, 12: 1, 14: 1, 16: 1, 18: 1,
  19: 1, 21: 1, 23: 1, 25: 1, 27: 1, 30: 1, 32: 1, 34: 1, 36: 1
};
function colorOf(n) {
  if (n === 0) return "green";
  return RLT_RED[n] ? "red" : "black";
}
function colorLabel(c) {
  return c === "red" ? t("rltRed") : c === "black" ? t("rltBlack") : t("rltGreen");
}

function viewRoulette() {
  var body = mountPanel("rltName");
  var st = { type: null, num: null, spinning: false, log: [] };
  function fb(text, cls) { feedGlobal(body, text, cls, st.log); }

  function renderTable() {
    if (points() < 1) {
      setBody(body,
        '<p class="hint">' + esc(t("rltNoPts")) + "</p>" +
        '<div class="feed" id="g-feed"></div>', st.log);
      return;
    }
    setBody(body,
      '<p class="hint">' + esc(t("rltRule")) + "</p>" +
      '<div class="rlt-type-row">' +
        '<button class="rlt-type t-red" data-t="red" type="button">' + esc(t("rltRed")) + " 1:1</button>" +
        '<button class="rlt-type t-black" data-t="black" type="button">' + esc(t("rltBlack")) + " 1:1</button>" +
        '<button class="rlt-type t-green" data-t="green" type="button">' + esc(t("rltGreen")) + " 35:1</button>" +
        '<button class="rlt-type t-num" data-t="num" type="button">' + esc(t("rltNumber")) + " 35:1</button>" +
      "</div>" +
      '<div id="rlt-numbers" style="display:none"><p class="hint">' + esc(t("rltPick")) + "</p>" +
        '<div class="rlt-grid" id="rlt-grid"></div></div>' +
      '<div class="rlt-display" id="rlt-display">?</div>' +
      '<div class="row"><span class="hint">' + esc(t("rltStake")) + ':</span>' +
        '<input class="num-input" id="rlt-bet" type="number" min="1" max="' + points() + '" value="10"></div>' +
      '<div class="row">' +
        '<button class="btn gold" id="rlt-spin" type="button">' + esc(t("rltSpin")) + "</button>" +
        '<button class="btn ghost" id="rlt-leave" type="button">' + esc(t("rltLeave")) + "</button>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>', st.log);
    buildGrid();
    selectType(st.type);
    var tbtns = body.getElementsByClassName("rlt-type");
    for (var i = 0; i < tbtns.length; i++) {
      (function (idx) {
        tbtns[idx].onclick = function () {
          selectType(tbtns[idx].getAttribute("data-t"));
        };
      })(i);
    }
    document.getElementById("rlt-spin").onclick = spin;
    document.getElementById("rlt-leave").onclick = function () { showView(renderMenu); };
  }

  function selectType(type) {
    st.type = type;
    var tbtns = body.getElementsByClassName("rlt-type"), j;
    for (j = 0; j < tbtns.length; j++) {
      var base = tbtns[j].getAttribute("data-t");
      tbtns[j].className = "rlt-type t-" + base + (base === type ? " sel" : "");
    }
    var box = document.getElementById("rlt-numbers");
    if (box) box.style.display = type === "num" ? "block" : "none";
  }

  function buildGrid() {
    var g = document.getElementById("rlt-grid");
    var h = "", i;
    for (i = 0; i <= 36; i++) {
      h += '<button class="rlt-num ' + colorOf(i) + (st.num === i ? " sel" : "") +
        '" type="button" data-n="' + i + '">' + i + "</button>";
    }
    g.innerHTML = h;
    var nums = g.getElementsByClassName("rlt-num");
    for (i = 0; i < nums.length; i++) {
      (function (idx) {
        nums[idx].onclick = function () {
          st.num = parseInt(nums[idx].getAttribute("data-n"), 10);
          var k;
          for (k = 0; k < nums.length; k++) {
            var nn = parseInt(nums[k].getAttribute("data-n"), 10);
            nums[k].className = "rlt-num " + colorOf(nn) + (nn === st.num ? " sel" : "");
          }
        };
      })(i);
    }
  }

  function betLabel() {
    if (st.type === "red") return t("rltRed");
    if (st.type === "black") return t("rltBlack");
    if (st.type === "green") return t("rltGreen");
    return t("rltNumber") + " " + st.num;
  }

  function spin() {
    if (st.spinning) return;
    if (!st.type || (st.type === "num" && st.num === null)) {
      fb(st.type === "num" ? t("rltPick") : t("rltRed") + " / " + t("rltBlack"), "");
      return;
    }
    var max = points();
    var bet = parseInt(document.getElementById("rlt-bet").value, 10);
    if (isNaN(bet) || bet < 1) bet = 1;
    if (bet > max) bet = max;
    spend(bet);
    updateHUD();
    st.spinning = true;
    document.getElementById("rlt-spin").disabled = true;
    fb(t("rltOn", { n: bet, x: betLabel() }), "");
    fb(t("rltSpinning"), "");
    var result = ri(0, 36);
    if (save.rig) {
      if (st.type === "red") { do { result = ri(1, 36); } while (colorOf(result) !== "red"); }
      else if (st.type === "black") { do { result = ri(1, 36); } while (colorOf(result) !== "black"); }
      else if (st.type === "green") result = 0;
      else result = st.num;
    }
    var ticks = 0, maxTicks = 14;
    var disp = document.getElementById("rlt-display");
    var iv = setInterval(function () {
      if (!disp || !disp.parentNode) {
        clearInterval(iv);
        st.spinning = false;
        return;
      }
      ticks++;
      var n = ticks >= maxTicks ? result : ri(0, 36);
      disp.textContent = n;
      disp.className = "rlt-display " + colorOf(n);
      if (ticks >= maxTicks) {
        clearInterval(iv);
        st.spinning = false;
        settle(result, bet);
      }
    }, 120);
  }

  function settle(result, bet) {
    var c = colorOf(result);
    var win = false;
    if (st.type === "red") win = c === "red";
    else if (st.type === "black") win = c === "black";
    else if (st.type === "green") win = c === "green";
    else win = result === st.num;

    if (win) {
      if (st.type === "red" || st.type === "black") {
        credit(bet * 2);
        fb(t("rltWinEven", { x: betLabel(), n: bet }), "good");
        prizeToast(bet);
      } else {
        credit(bet * 36);
        fb(t("rltJackpot", { n: bet * 35 }), "gold");
        toast(t("rltJackpot", { n: bet * 35 }));
      }
      updateHUD();
    } else {
      fb(t("rltLose", { n: bet }), "bad");
    }
    fb(result + " \u00B7 " + colorLabel(c), c === "red" ? "bad" : c === "green" ? "good" : "");
    if (points() < 1) {
      fb(t("rltBroke"), "bad");
      renderTable();
    } else {
      var spinBtn = document.getElementById("rlt-spin");
      if (spinBtn) spinBtn.disabled = false;
      var betInput = document.getElementById("rlt-bet");
      if (betInput) betInput.setAttribute("max", points());
    }
  }

  renderTable();
}

/* ============================================================
   GAME 11: Point Shop
   ============================================================ */
var SHOP_ITEMS = [
  { id: "extra_guess", icon: "+2", price: 200, name: "itmGuess", desc: "itmGuessD" },
  { id: "helmet", icon: "1UP", price: 250, name: "itmHelmet", desc: "itmHelmetD" },
  { id: "banner", icon: "GOLD", price: 300, name: "itmBanner", desc: "itmBannerD" },
  { id: "clover", icon: "+10%", price: 500, name: "itmClover", desc: "itmCloverD" },
  { id: "calc", icon: "x2", price: 250, name: "itmCalc", desc: "itmCalcD" },
  { id: "clock", icon: "+100", price: 350, name: "itmClock", desc: "itmClockD" },
  { id: "paddle", icon: "50%", price: 200, name: "itmPaddle", desc: "itmPaddleD" },
  { id: "detector", icon: "SONAR", price: 300, name: "itmDetector", desc: "itmDetectorD" },
  { id: "ball", icon: "+1", price: 200, name: "itmBall", desc: "itmBallD" },
  { id: "tip", icon: "TIP", price: 150, name: "itmTip", desc: "itmTipD" }
];

function viewShop() {
  var body = mountPanel("shopName");
  var st = { log: [] };
  function fb(text, cls) { feedGlobal(body, text, cls, st.log); }

  function render() {
    var h = '<p class="hint">' + esc(t("shopYour")) + " " + points() + " " + esc(t("points")) + "</p>" +
      '<div class="shop-grid">';
    for (var i = 0; i < SHOP_ITEMS.length; i++) {
      var it = SHOP_ITEMS[i];
      var owned = owns(it.id);
      h += '<div class="item-card' + (owned ? " owned" : "") + '">' +
        '<div class="i-icon">' + it.icon + "</div>" +
        '<div class="i-name">' + esc(t(it.name)) + "</div>" +
        '<div class="i-desc">' + esc(t(it.desc)) + "</div>" +
        '<div class="i-price">' + (owned ? esc(t("shopOwned")) : it.price + " " + esc(t("points"))) + "</div>" +
        (owned ? "" : '<button class="btn" type="button" data-i="' + i + '">' + esc(t("shopBuy")) + "</button>") +
        "</div>";
    }
    h += '</div><div class="feed" id="g-feed"></div>';
    setBody(body, h, st.log);
    var btns = body.getElementsByClassName("btn");
    for (var j = 0; j < btns.length; j++) {
      (function (idx) {
        btns[idx].onclick = function () { buy(SHOP_ITEMS[parseInt(btns[idx].getAttribute("data-i"), 10)]); };
      })(j);
    }
  }

  function buy(it) {
    if (owns(it.id)) {
      fb(t("alreadyOwnedMsg") + " " + t(it.name), "");
      return;
    }
    if (points() < it.price) {
      fb(t("notEnough") + " " + (it.price - points()) + " " + t("morePts"), "bad");
      return;
    }
    spend(it.price);
    save.items.push(it.id);
    persist();
    fb(t("purchasedMsg") + " " + t(it.name) + "!", "gold");
    toast(t("purchasedMsg") + " " + t(it.name) + "!");
    updateHUD();
    render();
  }

  render();
}

/* ============================================================
   GAME 13: Pong
   ============================================================ */
function viewPong() {
  var body = mountPanel("pongName");
  var st = { w: 600, h: 300, pw: 10, ph: (owns("paddle") ? 90 : 60), bs: 10, ball: {x:300,y:150,vx:3,vy:2}, paddleY: 120, aiY: 120, score: 0, aiScore: 0, timer: 0, over: false, log: [], target: 5 };
  function fb(text, cls) { feedGlobal(body, text, cls, st.log); }

  function renderStart() {
    st.log = [];
    body.innerHTML =
      '<p class="hint">' + esc(t("pongDesc")) + '</p>' +
      '<p class="hint">Use Up/Down or W/S to move paddle. First to ' + st.target + ' wins.</p>' +
      '<div class="row"><button class="btn" id="pong-start" type="button">' + esc(t("startBtn")) + '</button></div>' +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("pong-start").onclick = startGame;
  }

  function startGame() {
    st.ball = {x: st.w/2, y: st.h/2, vx: pick([-3,3]), vy: pick([-2,-1,1,2])};
    st.paddleY = st.h/2 - st.ph/2;
    st.aiY = st.h/2 - st.ph/2;
    st.score = 0;
    st.aiScore = 0;
    st.over = false;
    body.innerHTML =
      '<div class="hilo-cards" style="justify-content:flex-start;gap:8px;">' +
        '<div class="hint" style="font-size:18px;font-weight:700;">You: <span id="pong-score">0</span>  |  AI: <span id="pong-aiscore">0</span></div>' +
      '</div>' +
      '<canvas id="pong-canvas" width="' + st.w + '" height="' + st.h + '" style="background:#0f0f0f;border:2px solid #333333;border-radius:4px;display:block;margin:0 auto;"></canvas>' +
      '<div class="feed" id="g-feed"></div>';
    var canvas = document.getElementById("pong-canvas");
    var ctx = canvas.getContext("2d");
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    st.keys = {};
    st.timer = setInterval(function() { pongLoop(ctx); }, 1000/60);
  }

  var keysPressed = {};

  function onKeyDown(e) { st.keys[e.key] = true; }
  function onKeyUp(e) { st.keys[e.key] = false; }

  function pongLoop(ctx) {
    if (st.over) return;
    if (!document.getElementById("pong-canvas")) {
      st.over = true;
      clearInterval(st.timer);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      return;
    }
    // Player paddle
    if (st.keys["ArrowUp"] || st.keys["w"] || st.keys["W"]) st.paddleY -= 6;
    if (st.keys["ArrowDown"] || st.keys["s"] || st.keys["S"]) st.paddleY += 6;
    st.paddleY = Math.max(0, Math.min(st.h - st.ph, st.paddleY));

    // AI paddle (simple tracking)
    var ballCenter = st.ball.y;
    var aiCenter = st.aiY + st.ph/2;
    if (aiCenter < ballCenter - 10) st.aiY += 4;
    else if (aiCenter > ballCenter + 10) st.aiY -= 4;
    st.aiY = Math.max(0, Math.min(st.h - st.ph, st.aiY));

    // Ball movement
    st.ball.x += st.ball.vx;
    st.ball.y += st.ball.vy;

    // Top/bottom walls
    if (st.ball.y <= st.bs/2 || st.ball.y >= st.h - st.bs/2) {
      st.ball.vy = -st.ball.vy;
      st.ball.y = Math.max(st.bs/2, Math.min(st.h - st.bs/2, st.ball.y));
    }

    // Player paddle collision (left side)
    if (st.ball.x - st.bs/2 <= st.pw && st.ball.x + st.bs/2 >= 0) {
      if (st.ball.y >= st.paddleY && st.ball.y <= st.paddleY + st.ph) {
        st.ball.vx = Math.abs(st.ball.vx) + 0.2;
        var hitPos = (st.ball.y - st.paddleY) / st.ph - 0.5;
        st.ball.vy = hitPos * 6;
      }
    }

    // AI paddle collision (right side)
    if (st.ball.x + st.bs/2 >= st.w - st.pw && st.ball.x - st.bs/2 <= st.w) {
      if (st.ball.y >= st.aiY && st.ball.y <= st.aiY + st.ph) {
        st.ball.vx = -Math.abs(st.ball.vx) - 0.2;
        var hitPos2 = (st.ball.y - st.aiY) / st.ph - 0.5;
        st.ball.vy = hitPos2 * 6;
      }
    }

    // Score check
    if (st.ball.x < 0) {
      st.aiScore++;
      document.getElementById("pong-aiscore").textContent = st.aiScore;
      resetBall();
    } else if (st.ball.x > st.w) {
      st.score++;
      document.getElementById("pong-score").textContent = st.score;
      resetBall();
    }

    // Render
    ctx.clearRect(0, 0, st.w, st.h);
    ctx.fillStyle = "#ffffff";
    // Center line
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(st.w/2, 0);
    ctx.lineTo(st.w/2, st.h);
    ctx.strokeStyle = "#333333";
    ctx.stroke();
    ctx.setLineDash([]);
    // Paddles
    ctx.fillRect(0, st.paddleY, st.pw, st.ph);
    ctx.fillRect(st.w - st.pw, st.aiY, st.pw, st.ph);
    // Ball
    ctx.beginPath();
    ctx.arc(st.ball.x, st.ball.y, st.bs/2, 0, Math.PI*2);
    ctx.fill();

    if (st.score >= st.target || st.aiScore >= st.target) {
      gameOver();
    }
  }

  function resetBall() {
    st.ball = {x: st.w/2, y: st.h/2, vx: pick([-3,3]), vy: pick([-2,-1,1,2])};
  }

  function gameOver() {
    st.over = true;
    clearInterval(st.timer);
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
    var won = st.score > st.aiScore;
    var p = award(won ? 50 : 0);
    if (won) {
      fb(t("youWin"), "good");
      if (p) fb(t("prizeWon", {n: p}), "gold");
    } else {
      fb(t("computerWins"), "bad");
    }
    prizeToast(p);
    updateHUD();
    againBtn(body, function () { viewPong(); });
  }

  renderStart();
}

/* ============================================================
   Connect Four helpers (shared by SP views and multiplayer)
   ============================================================ */
function c4Drop(board, col) {
  for (var r = 5; r >= 0; r--) if (board[r * 7 + col] === " ") return r;
  return -1;
}
function c4Cols(board) {
  var a = [];
  for (var c = 0; c < 7; c++) if (board[c] === " ") a.push(c);
  return a;
}
function c4Result(b) {
  var dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (var r = 0; r < 6; r++) {
    for (var c = 0; c < 7; c++) {
      var v = b[r * 7 + c];
      if (v === " ") continue;
      for (var d = 0; d < 4; d++) {
        var rr = r, cc = c, cnt = 0;
        while (cnt < 4 && rr >= 0 && rr < 6 && cc >= 0 && cc < 7 && b[rr * 7 + cc] === v) {
          cnt++; rr += dirs[d][0]; cc += dirs[d][1];
        }
        if (cnt >= 4) return v;
      }
    }
  }
  if (b.indexOf(" ") !== -1) return null;
  return "tie";
}
function c4TryWin(b, mark) {
  var cols = c4Cols(b);
  for (var i = 0; i < cols.length; i++) {
    var r = c4Drop(b, cols[i]);
    b[r * 7 + cols[i]] = mark;
    var won = c4Result(b) === mark;
    b[r * 7 + cols[i]] = " ";
    if (won) return cols[i];
  }
  return null;
}
function c4MakesThree(b, mark) {
  var dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  var cols = c4Cols(b);
  for (var i = 0; i < cols.length; i++) {
    var r = c4Drop(b, cols[i]);
    b[r * 7 + cols[i]] = mark;
    var found = false;
    for (var rr = 0; rr < 6 && !found; rr++) {
      for (var cc = 0; cc < 7 && !found; cc++) {
        if (b[rr * 7 + cc] !== mark) continue;
        for (var d = 0; d < 4 && !found; d++) {
          var vals = [], ar = rr, ac = cc, ok = true;
          for (var k = 0; k < 4; k++) {
            if (ar >= 0 && ar < 6 && ac >= 0 && ac < 7) {
              vals.push(b[ar * 7 + ac]); ar += dirs[d][0]; ac += dirs[d][1];
            } else { ok = false; break; }
          }
          if (ok && vals.length === 4 && vals.join("").split(mark).length === 3 &&
              vals.join("").split(" ").length === 2) found = true;
        }
      }
    }
    b[r * 7 + cols[i]] = " ";
    if (found) return cols[i];
  }
  return null;
}
function c4CompMove(b, level) {
  var cols = c4Cols(b);
  if (!cols.length) return null;
  var win = c4TryWin(b, "O");
  if (level === 1) {
    if (win !== null && Math.random() < 0.4) return win;
    return cols[Math.floor(Math.random() * cols.length)];
  }
  if (win !== null) return win;
  var block = c4TryWin(b, "X");
  if (level === 2) {
    if (block !== null) return block;
    if (cols.indexOf(3) !== -1 && Math.random() < 0.7) return 3;
    return cols[Math.floor(Math.random() * cols.length)];
  }
  if (block !== null) return block;
  var mine = c4MakesThree(b, "O");
  if (mine !== null) return mine;
  var stop = c4MakesThree(b, "X");
  if (stop !== null) return stop;
  if (cols.indexOf(3) !== -1 && Math.random() < 0.8) return 3;
  return cols[Math.floor(Math.random() * cols.length)];
}

/* ============================================================
   GAME: Connect Four (single player)
   ============================================================ */
function viewC4() {
  var body = mountPanel("c4Name");
  var st = { board: null, level: 0, over: true, busy: false };

  function renderDiff() {
    body.innerHTML =
      '<p class="hint">' + esc(t("c4Intro")) + "</p>" +
      '<div class="diff-row">' +
        c4Diff(1, t("levelEasy"), t("c4EasySub"), 15) +
        c4Diff(2, t("levelMedium"), t("c4MedSub"), 50) +
        c4Diff(3, t("levelHard"), t("c4HardSub"), 250) +
      "</div>";
    var btns = body.getElementsByClassName("diff-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        b.onclick = function () { start(parseInt(b.getAttribute("data-l"), 10)); };
      })(btns[i]);
    }
  }
  function c4Diff(l, name, sub, prize) {
    return '<button class="diff-btn" type="button" data-l="' + l + '">' +
      '<div class="d-name">' + esc(name) + "</div>" +
      '<div class="d-sub">' + esc(sub) + "<br>" +
      esc(t("prizeWord") + " " + prize) + "</div></button>";
  }

  function start(level) {
    st.level = level;
    st.board = [];
    for (var i = 0; i < 42; i++) st.board.push(" ");
    st.over = false;
    st.busy = false;
    body.innerHTML =
      '<div class="c4-grid" id="c4-grid"></div>' +
      '<p class="hint" id="c4-msg"></p>' +
      '<div class="feed" id="g-feed"></div>';
    paint();
  }

  function paint() {
    var g = document.getElementById("c4-grid");
    var h = "", i;
    for (i = 0; i < 42; i++) {
      var v = st.board[i];
      h += '<div class="c4-cell' + (v !== " " ? " filled" : "") +
        '" data-c="' + (i % 7) + '">' +
        (v === "X" ? '<span class="c4-x">&#9679;</span>' :
         v === "O" ? '<span class="c4-o">&#9675;</span>' : "") + "</div>";
    }
    g.innerHTML = h;
    var cells = g.getElementsByClassName("c4-cell");
    for (i = 0; i < cells.length; i++) {
      (function (cell) {
        cell.onclick = function () {
          if (st.over || st.busy) return;
          playerMove(parseInt(cell.getAttribute("data-c"), 10));
        };
      })(cells[i]);
    }
  }

  function setMsg(s) {
    var el = document.getElementById("c4-msg");
    if (el) el.textContent = s;
  }

  function playerMove(col) {
    var row = c4Drop(st.board, col);
    if (row < 0) { feedLine(body, t("c4Full"), "bad"); return; }
    st.board[row * 7 + col] = "X";
    var r = c4Result(st.board);
    if (r) { paint(); finish(r); return; }
    st.busy = true;
    setMsg(t("tttThinking"));
    paint();
    setTimeout(function () {
      var mv = c4CompMove(st.board, st.level);
      if (mv !== null) {
        var rr = c4Drop(st.board, mv);
        st.board[rr * 7 + mv] = "O";
      }
      st.busy = false;
      var r2 = c4Result(st.board);
      paint();
      if (r2) finish(r2);
      else setMsg("");
    }, 350);
  }

  function finish(r) {
    st.over = true;
    setMsg("");
    var prize = 0, msg;
    if (r === "X") { prize = [15, 50, 250][st.level - 1]; msg = t("youWin"); }
    else if (r === "O") { msg = t("computerWins"); }
    else { prize = [5, 10, 30][st.level - 1]; msg = t("drawGame"); }
    feedLine(body, msg, r === "O" ? "bad" : "good");
    if (prize) {
      var p = award(prize);
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    }
    againBtn(body, function () { viewC4(); });
  }

  renderDiff();
}

/* ============================================================
   GAME: Connect Four (multiplayer)
   ============================================================ */
function viewMPC4() {
  var body = mountPanel("c4Name");

  MP.onGame = function (m) {
    if (m.t === "c4_state" && MP.match) {
      MP.match.board = m.board;
      MP.match.turn = m.turn;
      MP.match.over = false;
      paint();
    } else if (m.t === "c4_over" && MP.match) {
      MP.match.board = m.board;
      MP.match.over = true;
      paint();
      var kind = m.winner === null ? "draw" : (m.winner === MP.selfId ? "win" : "lose");
      mpFinish(body, kind, 40);
    }
  };

  function myTurn() {
    var m = MP.match;
    return m && !m.over && m.board &&
      (m.role === "X" ? m.turn === "X" : m.turn === "O");
  }

  function paint() {
    var m = MP.match;
    if (!m || !m.board) return;
    var g = document.getElementById("c4-grid");
    if (!g) { body.innerHTML = base(); g = document.getElementById("c4-grid"); }
    var h = "", i;
    for (i = 0; i < 42; i++) {
      var v = m.board[i];
      h += '<div class="c4-cell' + (v !== " " ? " filled" : "") +
        '" data-c="' + (i % 7) + '">' +
        (v === "X" ? '<span class="c4-x">&#9679;</span>' :
         v === "O" ? '<span class="c4-o">&#9675;</span>' : "") + "</div>";
    }
    g.innerHTML = h;
    var cells = g.getElementsByClassName("c4-cell");
    for (i = 0; i < cells.length; i++) {
      (function (cell) {
        cell.onclick = function () {
          var mm = MP.match;
          if (!mm || mm.over || !myTurn()) return;
          if (c4Drop(mm.board, parseInt(cell.getAttribute("data-c"), 10)) < 0) return;
          mpSendMsg({ t: "c4", col: parseInt(cell.getAttribute("data-c"), 10) });
        };
      })(cells[i]);
    }
    var msg = document.getElementById("c4-msg");
    if (msg) {
      if (m.over) msg.textContent = "";
      else if (myTurn()) msg.textContent = t("mpYourTurn");
      else msg.textContent = t("mpWaitTurn");
    }
  }

  function base() {
    var m = MP.match;
    return '<p class="hint">You are ' + esc(m ? m.role : "?") + " - vs " +
      esc(m ? m.opp : "?") + "</p>" +
      '<div class="c4-grid" id="c4-grid"></div>' +
      '<p class="hint" id="c4-msg"></p>' +
      '<div class="feed" id="g-feed"></div>';
  }

  if (MP.match && MP.match.board) { paint(); }
  else { body.innerHTML = base(); }
}

/* ============================================================
   GAME: 2048
   ============================================================ */
function view2048() {
  var body = mountPanel("g2048Name");
  var st = { g: [], score: 0, over: false, reached: false };

  function spawn() {
    var empty = [], r, c;
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) if (st.g[r][c] === 0) empty.push([r, c]);
    if (!empty.length) return;
    var p = empty[Math.floor(Math.random() * empty.length)];
    st.g[p[0]][p[1]] = Math.random() < 0.1 ? 4 : 2;
    st.lastSpawn = [p[0], p[1]];
  }

  function slideLine(line) {
    var vals = line.filter(function (v) { return v !== 0; });
    var out = [], merged = [], gained = 0, i = 0;
    while (i < vals.length) {
      if (i + 1 < vals.length && vals[i] === vals[i + 1]) {
        out.push(vals[i] * 2);
        merged.push(true);
        gained += vals[i] * 2;
        i += 2;
      } else {
        out.push(vals[i]);
        merged.push(false);
        i += 1;
      }
    }
    while (out.length < 4) { out.push(0); merged.push(false); }
    return { line: out, gained: gained, merged: merged };
  }

  function move(dir) { /* 0=left 1=right 2=up 3=down */
    var moved = false, k, old, line, res, nv, flags, q;
    st.merged = [];
    for (k = 0; k < 4; k++) {
      if (dir === 0 || dir === 1) old = st.g[k].slice(0);
      else old = [st.g[0][k], st.g[1][k], st.g[2][k], st.g[3][k]];
      line = (dir === 1 || dir === 3) ? old.slice(0).reverse() : old.slice(0);
      res = slideLine(line);
      nv = (dir === 1 || dir === 3) ? res.line.slice(0).reverse() : res.line;
      flags = (dir === 1 || dir === 3) ? res.merged.slice(0).reverse() : res.merged;
      for (q = 0; q < 4; q++) {
        if (flags[q]) st.merged.push(dir <= 1 ? [k, q] : [q, k]);
      }
      st.score += res.gained;
      if (nv.join() !== old.join()) moved = true;
      if (dir === 0 || dir === 1) st.g[k] = nv;
      else for (var r = 0; r < 4; r++) st.g[r][k] = nv[r];
    }
    return moved;
  }

  function hasMoves() {
    var r, c;
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) {
      if (st.g[r][c] === 0) return true;
      if (c < 3 && st.g[r][c] === st.g[r][c + 1]) return true;
      if (r < 3 && st.g[r][c] === st.g[r + 1][c]) return true;
    }
    return false;
  }

  function start() {
    st.g = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    st.score = 0;
    st.over = false;
    st.reached = false;
    st.lastSpawn = null;
    st.merged = [];
    spawn();
    spawn();
    body.innerHTML =
      '<p class="hint">' + esc(t("g2048Rule")) + "</p>" +
      '<div class="mp-score" id="g2048-score">0</div>' +
      '<div class="g2048-grid" id="g2048-grid"></div>' +
      '<div class="g2048-controls">' +
        '<button class="btn ghost" data-d="0" type="button">&#9664; left</button>' +
        '<button class="btn ghost" data-d="2" type="button">&#9650; up</button>' +
        '<button class="btn ghost" data-d="3" type="button">&#9660; down</button>' +
        '<button class="btn ghost" data-d="1" type="button">right &#9654;</button>' +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    var btns = body.getElementsByClassName("btn");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        var d = b.getAttribute("data-d");
        if (d === null) return;
        b.onclick = function () { doMove(parseInt(d, 10)); };
      })(btns[i]);
    }
    paint();
  }

  function paint() {
    var g = document.getElementById("g2048-grid");
    if (!g) return;
    var h = "", r, c;
    for (r = 0; r < 4; r++) {
      for (c = 0; c < 4; c++) {
        var v = st.g[r][c];
        var cls = "g2048-cell" + (v ? " n" + (v <= 2048 ? v : 2048) : "");
        if (st.lastSpawn && st.lastSpawn[0] === r && st.lastSpawn[1] === c) cls += " new";
        if (st.merged) {
          for (var mi = 0; mi < st.merged.length; mi++) {
            if (st.merged[mi][0] === r && st.merged[mi][1] === c) { cls += " merged"; break; }
          }
        }
        h += '<div class="' + cls + '">' + (v ? v : "") + "</div>";
      }
    }
    g.innerHTML = h;
    var sc = document.getElementById("g2048-score");
    if (sc) sc.textContent = st.score;
  }

  function doMove(dir) {
    if (st.over) return;
    if (!move(dir)) return;
    spawn();
    paint();
    if (!st.reached) {
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
        if (st.g[r][c] >= 2048) {
          st.reached = true;
          feedLine(body, t("g2048Reached"), "gold");
        }
      }
    }
    if (!hasMoves()) {
      st.over = true;
      var prize = award(Math.min(300, Math.floor(st.score / 20)));
      feedLine(body, t("g2048Over", { n: st.score }), "bad");
      if (prize) feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
      updateHUD();
      againBtn(body, function () { view2048(); });
    }
  }

  function onKey(e) {
    if (!document.getElementById("g2048-grid")) return;
    var dirs = { ArrowLeft: 0, a: 0, A: 0, ArrowRight: 1, d: 1, D: 1,
                 ArrowUp: 2, w: 2, W: 2, ArrowDown: 3, s: 3, S: 3 };
    if (e.key in dirs) {
      if (e.preventDefault) e.preventDefault();
      doMove(dirs[e.key]);
    }
  }
  document.addEventListener("keydown", onKey);

  start();
}

/* ============================================================
   SECRET CODE + BONUS GAMES (psp proszkow / hint: a school)
   ============================================================ */
function bonusUnlocked() {
  try { return localStorage.getItem("kac_bonus") === "1"; } catch (e) { return false; }
}
function normalizeCode(v) {
  return String(v || "").toLowerCase().replace(/\s+/g, " ").trim();
}
function menuGames() {
  if (!bonusUnlocked()) return GAMES;
  var out = [], i;
  for (i = 0; i < GAMES.length; i++) {
    if (GAMES[i].view === viewShop) out = out.concat(BONUS_GAMES);
    out.push(GAMES[i]);
  }
  return out;
}
function codeBarHtml() {
  var status = "";
  if (bonusUnlocked()) {
    status = '<div class="codebar-hint">code accepted - secret games unlocked. have another code? go ahead:</div>';
  }
  return '<div class="codebar">' +
    status +
    '<div class="codebar-row">' +
      '<span class="codebar-label">[ secret code ]</span>' +
      '<input class="code-input" id="code-input" maxlength="24" autocomplete="off" spellcheck="false" placeholder="...">' +
      '<button class="btn small" id="code-go" type="button">OK</button>' +
    "</div>" +
    '<div class="codebar-hint">' + esc(t("codeHint")) + "</div>" +
    "</div>";
}
function tryBonusCode() {
  var inp = document.getElementById("code-input");
  if (!inp) return;
  var v = normalizeCode(inp.value);
  if (v === "psp proszkow") {
    var was = bonusUnlocked();
    try { localStorage.setItem("kac_bonus", "1"); } catch (e) {}
    toast(was ? "Secret games were already unlocked." : t("codeOk"));
    renderMenu();
  } else if (v === "gaiq?|/956q$3uk>" || (function () {
      /* forgiving: keyboard layouts can mangle the symbols */
      var skel = v.replace(/[^a-z0-9]/g, "");
      return skel === "gaiq956q3uk";
    })()) {
    try { localStorage.setItem("kac_admin", "1"); } catch (e2) {}
    toast("Admin unlocked - use the ADMIN button (or F8 / Ctrl+Alt+A).");
    renderMenu();
    adminEnsureButton();
    if (!adminOpen) toggleAdminPanel();
  } else if (v === "sub2kocikplays") {
    if (!save.milestone1mil) {
      save.milestone1mil = true;
      credit(1000000);
      try { localStorage.setItem("kac_bonus", "1"); } catch (e) {}
      toast("Code accepted! +1,000,000 points. Secret games unlocked.");
    } else {
      toast("You already claimed the 1,000,000 points.");
    }
    try { persist(); } catch (e) {}
    if (typeof updateHUD === "function") updateHUD();
    renderMenu();
  } else {
    toast(t("codeBad"));
    if (inp) inp.value = "";
  }
}


/* ============================================================
   ADMIN PANEL (code: gAiq?|/956Q$3uk>)
   open/close: the ADMIN button (bottom-left), F8, or Ctrl+Alt+A
   (F8 alone is unreliable: many laptops need Fn, and browsers/devtools grab it)
   ============================================================ */
function adminUnlocked() {
  try { return localStorage.getItem("kac_admin") === "1"; } catch (e) { return false; }
}
var adminOpen = false;
function adminSecretsHtml() {
  return "CODES\n" +
    "  psp proszkow       -> 15 secret games\n" +
    "  Sub2Kocikplays     -> +1,000,000 points (once)\n" +
    "  gAiq?|/956Q$3uk>   -> this admin panel (ADMIN button / F8 / Ctrl+Alt+A)\n" +
    "\nFLAGS\n" +
    "  kac_bonus  = " + localStorage.getItem("kac_bonus") + "\n" +
    "  kac_admin  = " + localStorage.getItem("kac_admin") + "\n" +
    "  milestone1mil = " + (save.milestone1mil ? "claimed" : "no") + "\n" +
    "  rig = " + (save.rig ? "ON" : "off") + "\n" +
    "  rrRig = " + (save.rrRig ? "ON" : "off") + "\n" +
    "\nSECRETS\n" +
    "  save key: " + SAVE_KEY + "\n" +
    "  daily bonus +50 (100 with Alarm Clock)\n" +
    "  shop: extra_guess helmet banner clover calc clock\n" +
    "        paddle detector ball tip  (10 items)\n" +
    "  bonus games: 15 - reaction, dice, slots, double, typing,\n" +
    "    mastermind, hanoi, plinko, breakout, penalty, lotto,\n" +
    "    matchsticks, depth charge, 15 puzzle, car dodge\n" +
    "  hint 'a school' = psp proszkow\n" +
    "  free earners: 1,2,4,5,7,8,9,12-19 + daily bonus";
}
function adminEnsureButton() {
  if (!adminUnlocked() || !document.body) return;
  var b = document.getElementById("admin-btn");
  if (b) return;
  b = document.createElement("button");
  b.id = "admin-btn";
  b.type = "button";
  b.textContent = "ADMIN";
  b.onclick = function () { toggleAdminPanel(); };
  document.body.appendChild(b);
}
function adminPanelEl() {
  var el = document.getElementById("admin-panel");
  if (!el || !el.parentNode) {
    if (!el) el = document.createElement("div");
    el.id = "admin-panel";
    if (document.body && document.body.appendChild) document.body.appendChild(el);
  }
  return el;
}
function buildAdminPanel(el) {
  el.innerHTML =
    '<div class="adm-head"><span>[ ADMIN PANEL ]</span><button class="btn small" id="adm-close" type="button">X</button></div>' +
    '<div class="adm-sect">points</div>' +
    '<div class="adm-row">' +
      '<input class="num-input" id="adm-pts" type="number" step="1" value="' + save.points + '">' +
      '<button class="btn small" id="adm-set" type="button">SET</button>' +
    "</div>" +
    '<div class="adm-sect">rig</div>' +
    '<div class="adm-row">' +
      '<button class="btn small" id="adm-rig" type="button">' + (save.rig ? "RIG: ON" : "RIG: OFF") + "</button>" +
      '<span class="adm-note">roulette / blackjack / rps / higher-lower always win, guess reveals the answer</span>' +
    "</div>" +
    '<div class="adm-row">' +
      '<button class="btn small" id="adm-rr-rig" type="button">' + (save.rrRig ? "RR RIG: ON" : "RR RIG: OFF") + "</button>" +
      '<span class="adm-note">Russian Roulette: you never lose, bot always loses</span>' +
    "</div>" +
    '<div class="adm-sect">secrets</div>' +
    '<button class="btn small" id="adm-secs" type="button">SHOW CODES &amp; SECRETS</button>' +
    '<pre id="adm-secrets" style="display:none"></pre>' +
    '<div id="adm-extra"></div>';
  if (typeof admBuildExtra === "function") admBuildExtra(document.getElementById("adm-extra"));
  document.getElementById("adm-close").onclick = function () { toggleAdminPanel(); };
  document.getElementById("adm-set").onclick = function () {
    var raw = String(document.getElementById("adm-pts").value);
    if (raw === "") { toast("Enter a number."); return; }
    var v = Number(raw);
    if (isNaN(v)) { toast("Not a number."); return; }
    v = Math.floor(v);
    save.points = v;
    if (v < 0) save.negAllowed = true;
    persist();
    updateHUD();
    toast("Points set to " + v + ".");
  };
  document.getElementById("adm-rig").onclick = function () {
    save.rig = !save.rig;
    persist();
    document.getElementById("adm-rig").textContent = save.rig ? "RIG: ON" : "RIG: OFF";
    toast(save.rig ? "Rig ON - the games are yours." : "Rig off.");
  };
  document.getElementById("adm-rr-rig").onclick = function () {
    save.rrRig = !save.rrRig;
    persist();
    document.getElementById("adm-rr-rig").textContent = save.rrRig ? "RR RIG: ON" : "RR RIG: OFF";
    toast(save.rrRig ? "Russian Roulette rig ON - you always survive." : "Russian Roulette rig off.");
  };
  document.getElementById("adm-secs").onclick = function () {
    var pre = document.getElementById("adm-secrets");
    pre.textContent = adminSecretsHtml();
    pre.style.display = pre.style.display === "none" ? "block" : "none";
  };
}
function toggleAdminPanel() {
  if (!adminUnlocked()) return;
  adminOpen = !adminOpen;
  var el = adminPanelEl();
  if (!adminOpen) {
    el.style.display = "none";
    el.innerHTML = "";
    return;
  }
  buildAdminPanel(el);
  el.style.display = "block";
}

/* ============================================================
   BONUS GAME: Reaction Test
   ============================================================ */
function viewReaction() {
  var body = mountPanel("rxName");
  var st = { state: 0, t0: 0, timer: 0 };
  body.innerHTML =
    '<p class="hint">' + esc(t("rxRule")) + "</p>" +
    '<div class="rx-pad" id="rx-pad">' + esc(t("rxStart")) + "</div>" +
    '<div class="feed" id="g-feed"></div>';
  var pad = document.getElementById("rx-pad");
  pad.onclick = function () {
    if (st.state === 0) {
      st.state = 1;
      pad.className = "rx-pad wait";
      pad.textContent = t("rxWait");
      st.timer = setTimeout(function () {
        st.state = 2;
        st.t0 = new Date().getTime();
        pad.className = "rx-pad go";
        pad.textContent = t("rxGo");
      }, 900 + Math.floor(Math.random() * 2600));
    } else if (st.state === 1) {
      clearTimeout(st.timer);
      st.state = 0;
      pad.className = "rx-pad";
      pad.textContent = t("rxStart");
      feedLine(body, t("rxEarly"), "bad");
    } else if (st.state === 2) {
      var ms = new Date().getTime() - st.t0;
      st.state = 0;
      pad.className = "rx-pad";
      pad.textContent = ms + " ms - " + t("rxRetry");
      var prize = ms < 250 ? 40 : (ms < 350 ? 25 : (ms < 500 ? 10 : 0));
      feedLine(body, t("rxTime", { n: ms }), prize ? "good" : "");
      if (prize) {
        var p = award(prize);
        feedLine(body, t("prizeWon", { n: p }), "gold");
        prizeToast(p);
        updateHUD();
      }
    }
  };
}

/* ============================================================
   BONUS GAME: Dice (bet high / low, 7 pushes)
   ============================================================ */
function viewDice() {
  var body = mountPanel("diceName");
  var st = { busy: false };

  function renderPlay() {
    var max = points();
    var h = '<p class="hint">' + esc(t("diceRule")) + "</p>";
    h += '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
      '<input class="num-input" id="dice-bet" type="number" min="0" max="' + max +
      '" value="' + Math.min(10, max) + '"></div>';
    h += '<div class="dice-face" id="dice-face">? + ?</div>';
    h += '<div class="mp-row">' +
      '<button class="btn" id="dice-high" type="button">&#9650; ' + esc(t("diceHigh")) + " (8-12)</button>" +
      '<button class="btn alt" id="dice-low" type="button">&#9660; ' + esc(t("diceLow")) + " (2-6)</button>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    body.innerHTML = h;
    document.getElementById("dice-high").onclick = function () { roll(1); };
    document.getElementById("dice-low").onclick = function () { roll(0); };
  }

  function roll(high) {
    if (st.busy) return;
    var betEl = document.getElementById("dice-bet");
    var b = parseInt(betEl ? betEl.value : "0", 10);
    if (isNaN(b) || b < 0) b = 0;
    if (b > points()) b = points();
    if (b > 0 && !spend(b)) return;
    st.busy = true;
    var face = document.getElementById("dice-face");
    var spins = 0;
    var iv = setInterval(function () {
      spins++;
      if (spins > 7) {
        clearInterval(iv);
        var a = 1 + Math.floor(Math.random() * 6);
        var c = 1 + Math.floor(Math.random() * 6);
        var sum = a + c;
        face.textContent = a + " + " + c + " = " + sum;
        face.className = "dice-face land";
        settle(b, high, sum);
        st.busy = false;
      } else {
        face.className = "dice-face spin";
        face.textContent = (1 + Math.floor(Math.random() * 6)) + " + " +
          (1 + Math.floor(Math.random() * 6)) + " ...";
      }
    }, 90);
  }

  function settle(b, high, sum) {
    if (sum === 7) {
      credit(b);
      feedLine(body, t("diceRoll", { s: sum }) + " - " + t("dicePush"), "");
    } else if ((sum >= 8) === !!high) {
      credit(b * 2);
      var p = b > 0 ? b : 0;
      feedLine(body, t("diceRoll", { s: sum }) + " - " + t("diceWin", { n: p }), "good");
      if (b > 0) { prizeToast(b); }
    } else {
      feedLine(body, t("diceRoll", { s: sum }) + " - " +
        (b > 0 ? t("diceLose", { n: b }) : t("diceLose", { n: 0 })), "bad");
    }
    updateHUD();
  }

  renderPlay();
}

/* ============================================================
   NEW GAME: Sequence (normal, free earner)
   ============================================================ */
function viewSequence() {
  var body = mountPanel("seqName");
  var st = { round: 1, seq: [], input: 0, phase: "idle", passed: 0 };
  var PAD = ["\u25B2", "\u25CF", "\u25A0", "\u2605"];

  function buildPad(g) {
    var h = "", i;
    for (i = 0; i < 4; i++) {
      h += '<button class="seq-btn" type="button" data-i="' + i + '">' + PAD[i] + "</button>";
    }
    g.innerHTML = h;
    var btns = g.getElementsByClassName("seq-btn");
    for (i = 0; i < btns.length; i++) {
      (function (b) {
        b.onclick = function () { onPick(parseInt(b.getAttribute("data-i"), 10)); };
      })(btns[i]);
    }
  }

  function setMsg(s) {
    var el = document.getElementById("seq-msg");
    if (el) el.textContent = s;
  }

  function lightUp(i, cb) {
    var grid = document.getElementById("seq-grid");
    if (!grid) { if (cb) cb(); return; }
    var btns = grid.getElementsByClassName("seq-btn");
    if (btns[i]) btns[i].className = "seq-btn lit";
    setTimeout(function () {
      var b2 = grid.getElementsByClassName("seq-btn");
      if (b2[i]) b2[i].className = "seq-btn";
      if (cb) cb();
    }, 300);
  }

  function renderIdle() {
    body.innerHTML =
      '<p class="hint">' + esc(t("seqRule")) + "</p>" +
      '<div class="mp-row"><button class="btn" id="seq-start" type="button">' +
        esc(t("seqStart")) + "</button></div>" +
      '<div class="seq-grid" id="seq-grid"></div>' +
      '<p class="hint" id="seq-msg"></p>' +
      '<div class="feed" id="g-feed"></div>';
    buildPad(document.getElementById("seq-grid"));
    setMsg(t("seqIdle"));
    document.getElementById("seq-start").onclick = nextRound;
  }

  function nextRound() {
    st.phase = "show";
    setMsg(t("seqWatch") + " " + t("seqRound", { n: st.round }));
    st.seq.push(Math.floor(Math.random() * 4));
    showSeq(0);
  }

  function showSeq(k) {
    if (k >= st.seq.length) {
      st.phase = "input";
      st.input = 0;
      setMsg(t("seqTurn"));
      return;
    }
    lightUp(st.seq[k], function () {
      setTimeout(function () { showSeq(k + 1); }, 160);
    });
  }

  function onPick(i) {
    if (st.phase !== "input") return;
    lightUp(i, null);
    if (st.seq[st.input] === i) {
      st.input++;
      if (st.input >= st.seq.length) {
        st.passed = st.round;
        st.round++;
        st.phase = "wait";
        setMsg("\u2713 " + t("seqRound", { n: st.round }));
        setTimeout(nextRound, 700);
      }
    } else {
      st.phase = "over";
      var prize = award(Math.min(300, st.passed * 15));
      feedLine(body, t("seqFail", { n: st.passed }), "bad");
      if (prize) {
        feedLine(body, t("prizeWon", { n: prize }), "gold");
        prizeToast(prize);
      }
      updateHUD();
      againBtn(body, function () { viewSequence(); });
    }
  }

  renderIdle();
}

/* ============================================================
   BONUS: Slots
   ============================================================ */
function viewSlots() {
  var body = mountPanel("slotName");
  var st = { busy: false };
  var SYMS = ["7", "BAR", "*", "O", "X"];

  function render() {
    var max = points();
    body.innerHTML =
      '<p class="hint">' + esc(t("slotRule")) + "</p>" +
      '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="slot-bet" type="number" min="0" max="' + max +
        '" value="' + Math.min(10, max) + '"></div>' +
      '<div class="slot-face" id="slot-face"><span>?</span><span>?</span><span>?</span></div>' +
      '<div class="mp-row"><button class="btn" id="slot-spin" type="button">' +
        esc(t("slotSpin")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("slot-spin").onclick = spin;
  }

  function faceHtml(a, b, c) {
    return "<span>" + a + "</span><span>" + b + "</span><span>" + c + "</span>";
  }

  function spin() {
    if (st.busy) return;
    var betEl = document.getElementById("slot-bet");
    var b = parseInt(betEl ? betEl.value : "0", 10);
    if (isNaN(b) || b < 0) b = 0;
    if (b > points()) b = points();
    if (b > 0 && !spend(b)) return;
    st.busy = true;
    var face = document.getElementById("slot-face");
    var n = 0;
    var iv = setInterval(function () {
      n++;
      if (n > 9) {
        clearInterval(iv);
        var r = [pick(SYMS), pick(SYMS), pick(SYMS)];
        face.innerHTML = faceHtml(r[0], r[1], r[2]);
        settle(b, r);
        st.busy = false;
      } else {
        face.innerHTML = faceHtml(pick(SYMS), pick(SYMS), pick(SYMS));
      }
    }, 90);
  }

  function settle(b, r) {
    var triple = r[0] === r[1] && r[1] === r[2];
    var pair = !triple && (r[0] === r[1] || r[0] === r[2] || r[1] === r[2]);
    if (triple) {
      var win = b * 5;
      credit(win);
      feedLine(body, t("slotTriple"), "gold");
      feedLine(body, b > 0 ? t("slotWin", { n: win }) : t("slotFree"),
               b > 0 ? "good" : "");
      if (b > 0) prizeToast(win);
    } else if (pair) {
      var back = b * 2;
      credit(back);
      feedLine(body, t("slotPair"), "");
      feedLine(body, b > 0 ? t("slotWin", { n: back }) : t("slotFree"), "");
    } else {
      feedLine(body, t("slotLose", { n: b }), "bad");
    }
    updateHUD();
  }

  render();
}

/* ============================================================
   BONUS: Double or Nothing
   ============================================================ */
function viewDouble() {
  var body = mountPanel("dodName");
  var st = { pot: 0, flip: 0, over: true, busy: false };

  function renderStart() {
    st.over = false;
    st.flip = 0;
    st.busy = false;
    var max = points();
    body.innerHTML =
      '<p class="hint">' + esc(t("dodRule")) + "</p>" +
      '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="dod-bet" type="number" min="1" max="' + max +
        '" value="' + Math.min(20, max) + '"></div>' +
      '<div class="mp-row"><button class="btn" id="dod-go" type="button">' +
        esc(t("startBtn")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("dod-go").onclick = function () {
      var b = parseInt(document.getElementById("dod-bet").value, 10);
      if (isNaN(b) || b < 1) b = 1;
      if (b > points()) b = points();
      if (!spend(b)) return;
      st.pot = b;
      renderPlay();
    };
  }

  function renderPlay() {
    body.innerHTML =
      '<div class="mp-score">' + esc(t("dodPot", { n: st.pot })) + " - " +
        esc(t("dodRound", { n: st.flip + 1 })) + "</div>" +
      '<div class="mp-row">' +
        '<button class="btn" id="dod-h" type="button">' + esc(t("dodHeads")) + "</button>" +
        '<button class="btn alt" id="dod-t" type="button">' + esc(t("dodTails")) + "</button>" +
        (st.flip > 0 ? '<button class="btn gold" id="dod-cash" type="button">' +
          esc(t("dodCash", { n: st.pot })) + "</button>" : "") +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("dod-h").onclick = function () { flip("H"); };
    document.getElementById("dod-t").onclick = function () { flip("T"); };
    var cash = document.getElementById("dod-cash");
    if (cash) cash.onclick = cashOut;
  }

  function flip(call) {
    if (st.busy || st.over) return;
    st.busy = true;
    var res = Math.random() < 0.5 ? "H" : "T";
    var name = res === "H" ? t("dodHeads") : t("dodTails");
    if (call === res) {
      st.pot *= 2;
      st.flip++;
      feedLine(body, t("dodResult", { s: name, n: st.pot }), "good");
      if (st.flip >= 8) {
        credit(st.pot);
        feedLine(body, t("dodMax", { n: st.pot }), "gold");
        finish();
        return;
      }
      st.busy = false;
      renderPlay();
    } else {
      feedLine(body, t("dodBusted", { s: name, n: st.pot }), "bad");
      finish();
    }
  }

  function cashOut() {
    if (st.busy || st.over) return;
    credit(st.pot);
    feedLine(body, t("dodCashed", { n: st.pot }), "gold");
    updateHUD();
    finish();
  }

  function finish() {
    st.over = true;
    updateHUD();
    againBtn(body, function () { viewDouble(); });
  }

  renderStart();
}

/* ============================================================
   BONUS: Typing Speed
   ============================================================ */
function viewTyping() {
  var body = mountPanel("typeName");
  var PHRASES = [
    "the quick brown fox jumps over the lazy dog",
    "small boxes pack big quiz questions",
    "never write code with sticky keys on",
    "arcade nights need popcorn and juice",
    "typing fast is fun when robots watch",
    "secret codes open secret games here"
  ];
  var st = { text: "", start: 0 };

  function render() {
    st.text = pick(PHRASES);
    st.start = 0;
    body.innerHTML =
      '<p class="hint">' + esc(t("typeRule")) + "</p>" +
      '<div class="type-target" id="type-target">' + esc(st.text) + "</div>" +
      '<input class="text-input type-input" id="type-in" type="text" autocomplete="off" ' +
        'spellcheck="false" placeholder="' + esc(t("typePlaceholder")) + '">' +
      '<div class="feed" id="g-feed"></div>';
    var inp = document.getElementById("type-in");
    inp.oninput = function () {
      if (!st.start) st.start = new Date().getTime();
      if (inp.value === st.text) {
        var secs = (new Date().getTime() - st.start) / 1000;
        if (secs < 0.5) secs = 0.5;
        var wpm = Math.round((st.text.length / 5) / (secs / 60));
        if (wpm > 250) wpm = 250;
        feedLine(body, t("typeResult", { n: wpm, s: Math.round(secs) }), "good");
        var amount = wpm >= 45 ? 60 : (wpm >= 30 ? 35 : (wpm >= 20 ? 15 : 5));
        var p = award(amount);
        feedLine(body, t("prizeWon", { n: p }), "gold");
        prizeToast(p);
        updateHUD();
        againBtn(body, function () { viewTyping(); });
      }
    };
  }

  render();
}


/* ============================================================
   NEW GAME: Whack-a-Mole (normal)
   ============================================================ */
function viewWhack() {
  var body = mountPanel("wamName");
  var st = { score: 0, misses: 0, over: false, hole: -1, started: false, escT: 0 };

  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("wamRule")) + "</p>" +
      '<div class="mp-row"><button class="btn" id="wam-start" type="button">' +
        esc(t("wamStart")) + "</button></div>" +
      '<div class="mp-score" id="wam-line"></div>' +
      '<div class="wam-grid" id="wam-grid"></div>' +
      '<div class="feed" id="g-feed"></div>';
    build();
    update();
    document.getElementById("wam-start").onclick = function () {
      st.started = true;
      st.score = 0;
      st.misses = 0;
      spawn();
    };
  }

  function build() {
    var g = document.getElementById("wam-grid");
    var h = "", i;
    for (i = 0; i < 9; i++) h += '<div class="wam-hole" data-i="' + i + '"></div>';
    g.innerHTML = h;
    var holes = g.getElementsByClassName("wam-hole");
    for (i = 0; i < holes.length; i++) {
      (function (el) {
        el.onclick = function () { whack(parseInt(el.getAttribute("data-i"), 10)); };
      })(holes[i]);
    }
  }

  function update() {
    var el = document.getElementById("wam-line");
    if (el) el.textContent = t("wamLine", { n: st.score, m: st.misses });
  }

  function paint() {
    var g = document.getElementById("wam-grid");
    if (!g) return;
    var holes = g.getElementsByClassName("wam-hole");
    for (var i = 0; i < holes.length; i++) {
      holes[i].innerHTML = (i === st.hole) ? '<span class="mole">&#9679;</span>' : "";
      holes[i].className = "wam-hole" + (i === st.hole ? " up" : "");
    }
  }

  function spawn() {
    if (st.over) return;
    st.hole = Math.floor(Math.random() * 9);
    paint();
    st.escT = setTimeout(function () {
      if (st.over || st.hole === -1) return;
      st.hole = -1;
      st.misses++;
      update();
      paint();
      if (st.misses >= 3) { end(); return; }
      spawn();
    }, 1000);
  }

  function whack(i) {
    if (st.over || !st.started) return;
    if (i === st.hole) {
      clearTimeout(st.escT);
      st.hole = -1;
      st.score++;
      update();
      paint();
      spawn();
    } else {
      st.misses++;
      update();
      if (st.misses >= 3) end();
    }
  }

  function end() {
    st.over = true;
    clearTimeout(st.escT);
    st.hole = -1;
    paint();
    var prize = award(Math.min(150, st.score * 5));
    feedLine(body, t("wamOver", { n: st.score }), st.misses >= 3 ? "bad" : "");
    if (prize) {
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
    }
    updateHUD();
    againBtn(body, function () { viewWhack(); });
  }

  render();
}

/* ============================================================
   BONUS: Mastermind
   ============================================================ */
function viewMastermind() {
  var body = mountPanel("mmName");
  var st = { code: [], tries: 10, over: false };

  function newCode() {
    var pool = [1, 2, 3, 4, 5, 6, 7, 8];
    st.code = [];
    for (var i = 0; i < 4; i++) {
      st.code.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
  }

  function render() {
    newCode();
    st.tries = 10;
    st.over = false;
    body.innerHTML =
      '<p class="hint">' + esc(t("mmRule")) + "</p>" +
      '<div class="mp-row">' +
        '<input class="num-input" id="mm-in" maxlength="4" placeholder="1234">' +
        '<button class="btn" id="mm-go" type="button">' + esc(t("mmGuess")) + "</button>" +
      "</div>" +
      '<p class="hint" id="mm-left"></p>' +
      '<div class="feed" id="g-feed"></div>';
    updLeft();
    document.getElementById("mm-go").onclick = guess;
    document.getElementById("mm-in").onkeydown = function (e) {
      e = e || window.event;
      if (e.keyCode === 13) guess();
    };
  }

  function updLeft() {
    var el = document.getElementById("mm-left");
    if (el) el.textContent = t("mmLeft", { n: st.tries });
  }

  function guess() {
    if (st.over) return;
    var inp = document.getElementById("mm-in");
    var digits = [];
    var s = String(inp.value || "");
    for (var i = 0; i < s.length; i++) {
      if (s.charAt(i) >= "1" && s.charAt(i) <= "8") digits.push(parseInt(s.charAt(i), 10));
    }
    var uniq = {};
    var dup = false;
    for (i = 0; i < digits.length; i++) {
      if (uniq[digits[i]]) dup = true;
      uniq[digits[i]] = 1;
    }
    if (digits.length !== 4 || dup) { feedLine(body, t("mmBad"), "bad"); return; }
    st.tries--;
    var a = 0, b = 0;
    for (i = 0; i < 4; i++) {
      if (digits[i] === st.code[i]) a++;
      else if (st.code.indexOf(digits[i]) !== -1) b++;
    }
    feedLine(body, t("mmFb", { g: digits.join(""), a: a, b: b }), "");
    updLeft();
    inp.value = "";
    if (a === 4) {
      st.over = true;
      var p = award(60);
      feedLine(body, t("mmWin", { n: 10 - st.tries }), "good");
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
      againBtn(body, function () { viewMastermind(); });
      return;
    }
    if (st.tries <= 0) {
      st.over = true;
      var c = award(10);
      feedLine(body, t("mmLose", { c: st.code.join("") }), "bad");
      feedLine(body, t("prizeWon", { n: c }), "gold");
      updateHUD();
      againBtn(body, function () { viewMastermind(); });
    }
  }

  render();
}

/* ============================================================
   BONUS: Tower of Hanoi
   ============================================================ */
function viewHanoi() {
  var body = mountPanel("hanoiName");
  var st = { pegs: [[4, 3, 2, 1], [], []], sel: null, moves: 0, over: false };

  function render() {
    var h = '<p class="hint">' + esc(t("hanoiRule")) + "</p>";
    h += '<div class="hanoi-board">';
    for (var p = 0; p < 3; p++) {
      h += '<div class="hanoi-peg' + (st.sel === p ? " sel" : "") + '" data-p="' + p + '">';
      var stack = st.pegs[p];
      for (var k = stack.length - 1; k >= 0; k--) {
        var sz = stack[k];
        h += '<div class="hanoi-disc" style="width:' + (34 + sz * 24) +
          "px;background:#" + ["888888", "aaaaaa", "cccccc", "eeeeee"][sz - 1] + '"></div>';
      }
      h += '<div class="hanoi-peg-label">' + "ABC".charAt(p) + "</div></div>";
    }
    h += "</div>" +
      '<p class="hint" id="hanoi-msg">' + esc(t("hanoiHelp")) + " (" + st.moves + ")</p>" +
      '<div class="mp-row"><button class="btn ghost" id="hanoi-reset" type="button">reset</button></div>' +
      '<div class="feed" id="g-feed"></div>';
    body.innerHTML = h;
    var pgs = body.getElementsByClassName("hanoi-peg");
    for (var i = 0; i < pgs.length; i++) {
      (function (el) {
        el.onclick = function () { clickPeg(parseInt(el.getAttribute("data-p"), 10)); };
      })(pgs[i]);
    }
    document.getElementById("hanoi-reset").onclick = function () {
      st.pegs = [[4, 3, 2, 1], [], []];
      st.sel = null;
      st.moves = 0;
      render();
    };
  }

  function setMsg(s) {
    var el = document.getElementById("hanoi-msg");
    if (el) el.textContent = s;
  }

  function clickPeg(p) {
    if (st.over) return;
    if (st.sel === null) {
      if (!st.pegs[p].length) return;
      st.sel = p;
      render();
      return;
    }
    if (st.sel === p) { st.sel = null; render(); return; }
    var from = st.pegs[st.sel];
    var to = st.pegs[p];
    var disc = from[from.length - 1];
    if (to.length && to[to.length - 1] < disc) {
      feedLine(body, t("hanoiIll"), "bad");
      st.sel = null;
      render();
      return;
    }
    to.push(from.pop());
    st.moves++;
    st.sel = null;
    if (st.pegs[2].length === 4) {
      st.over = true;
      var m = st.moves;
      var prize = award(m <= 15 ? 60 : (m <= 20 ? 35 : 15));
      feedLine(body, t("hanoiWin", { n: m }), "good");
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
      updateHUD();
      render();
      againBtn(body, function () { viewHanoi(); });
      return;
    }
    render();
  }

  render();
}

/* ============================================================
   BONUS: Plinko
   ============================================================ */
function viewPlinko() {
  var body = mountPanel("plName");
  var st = { busy: false };
  var MULT = [0, 0.5, 1, 3, 1, 0.5, 0];
  var LAB = ["0x", "0.5x", "1x", "3x", "1x", "0.5x", "0x"];

  function render() {
    var max = points();
    var slots = "";
    for (var i = 0; i < 7; i++) slots += "<span>" + LAB[i] + "</span>";
    body.innerHTML =
      '<p class="hint">' + esc(t("plRule")) + "</p>" +
      '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="pl-bet" type="number" min="0" max="' + max +
        '" value="' + Math.min(10, max) + '"></div>' +
      '<div class="plinko-board" id="pl-board">' +
        '<div class="plinko-ball" id="pl-ball"></div>' +
        '<div class="plinko-slots">' + slots + "</div>" +
      "</div>" +
      '<div class="mp-row"><button class="btn" id="pl-drop" type="button">' +
        esc(t("plDrop")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("pl-drop").onclick = drop;
    var ball = document.getElementById("pl-ball");
    ball.style.left = (3.5 / 7 * 100) + "%";
    ball.style.top = "2%";
  }

  function drop() {
    if (st.busy) return;
    var betEl = document.getElementById("pl-bet");
    var b = parseInt(betEl ? betEl.value : "0", 10);
    if (isNaN(b) || b < 0) b = 0;
    if (b > points()) b = points();
    if (b > 0 && !spend(b)) return;
    st.busy = true;
    var ball = document.getElementById("pl-ball");
    var col = 3, row = 0;
    function step() {
      row++;
      col = Math.max(0, Math.min(6, col + (Math.floor(Math.random() * 3) - 1)));
      ball.style.left = ((col + 0.5) / 7 * 100) + "%";
      ball.style.top = (2 + row * 14) + "%";
      if (row < 6) {
        setTimeout(step, 130);
      } else {
        settle(b, MULT[col]);
        st.busy = false;
      }
    }
    setTimeout(step, 60);
  }

  function settle(b, m) {
    var gained = Math.floor(b * m);
    credit(gained);
    if (b === 0) {
      feedLine(body, t("plFree"), "");
    } else if (m === 3) {
      feedLine(body, t("plJack", { n: gained }), "gold");
      prizeToast(gained);
    } else if (m === 1) {
      feedLine(body, t("plPush"), "");
    } else if (m > 0) {
      feedLine(body, t("plHalf", { n: gained }), "");
    } else {
      feedLine(body, t("plGone"), "bad");
    }
    updateHUD();
  }

  render();
}


/* ============================================================
   NORMAL GAME: Lights Out
   ============================================================ */
function viewLights() {
  var body = mountPanel("loName");
  var st = { g: [], moves: 0, over: false };

  function toggle(r, c) {
    var offs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var k = 0; k < 5; k++) {
      var rr = r + offs[k][0], cc = c + offs[k][1];
      if (rr >= 0 && rr < 3 && cc >= 0 && cc < 3) st.g[rr * 3 + cc] = !st.g[rr * 3 + cc];
    }
  }
  function won() {
    for (var i = 0; i < 9; i++) if (st.g[i]) return false;
    return true;
  }
  function scramble() {
    st.g = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    st.moves = 0;
    st.over = false;
    for (var n = 0; n < 6; n++) toggle(Math.floor(Math.random() * 3), Math.floor(Math.random() * 3));
    if (won()) toggle(1, 1);
  }
  function render() {
    var h = '<p class="hint">' + esc(t("loRule")) + "</p>" +
      '<div class="mp-score" id="lo-line">' + esc(t("loMoves", { n: st.moves })) + "</div>" +
      '<div class="lo-grid">';
    for (var i = 0; i < 9; i++) {
      h += '<button class="lo-cell' + (st.g[i] ? " on" : "") + '" type="button" data-i="' + i + '"></button>';
    }
    h += "</div>" + '<div class="feed" id="g-feed"></div>';
    body.innerHTML = h;
    var cells = body.getElementsByClassName("lo-cell");
    for (var j = 0; j < cells.length; j++) {
      (function (el) {
        el.onclick = function () { press(parseInt(el.getAttribute("data-i"), 10)); };
      })(cells[j]);
    }
  }
  function press(i) {
    if (st.over) return;
    toggle(Math.floor(i / 3), i % 3);
    st.moves++;
    var ln = document.getElementById("lo-line");
    if (ln) ln.textContent = t("loMoves", { n: st.moves });
    if (won()) {
      st.over = true;
      var m = st.moves;
      var prize = award(m <= 10 ? 40 : (m <= 15 ? 25 : 10));
      feedLine(body, t("loWin", { n: m }), "good");
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
      updateHUD();
      againBtn(body, function () { viewLights(); });
      return;
    }
    render();
  }
  scramble();
  render();
}

/* ============================================================
   NORMAL GAME: Word Scramble
   ============================================================ */
var SW_WORDS = {
  en: ["pixel", "rocket", "button", "screen", "cursor", "memory", "cable", "socket", "buffer", "vector"],
  pl: ["piksel", "ekran", "myszka", "kursor", "plik", "okno", "haslo", "kabel", "dysk", "glosnik"]
};
function swScramble(w) {
  if (w.length < 4) return w;
  var a = w.split("");
  for (var i = 0; i < 12; i++) {
    var j = Math.floor(Math.random() * a.length);
    var k = Math.floor(Math.random() * a.length);
    var tmp = a[j]; a[j] = a[k]; a[k] = tmp;
    if (a.join("") !== w) return a.join("");
  }
  var t2 = a[0]; a[0] = a[1]; a[1] = t2;
  return a.join("") === w ? w.split("").reverse().join("") : a.join("");
}
function viewScramble() {
  var body = mountPanel("swName");
  var list = SW_WORDS[lang] || SW_WORDS.en;
  var st = { word: "", scr: "", tries: 3, over: false };

  function newWord() {
    st.word = pick(list);
    st.scr = swScramble(st.word);
    st.tries = 3;
    st.over = false;
    render();
  }
  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("swRule")) + "</p>" +
      '<div class="sw-word">' + esc(st.scr) + "</div>" +
      '<div class="mp-row"><input class="text-input" id="sw-in" maxlength="24" autocomplete="off">' +
      '<button class="btn" id="sw-go" type="button">' + esc(t("guessBtn")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("sw-go").onclick = submit;
    document.getElementById("sw-in").onkeydown = function (e) {
      e = e || window.event;
      if (e.keyCode === 13) submit();
    };
    document.getElementById("sw-in").focus();
  }
  function submit() {
    if (st.over) return;
    var v = (document.getElementById("sw-in").value || "").trim().toLowerCase();
    if (!v) return;
    if (v === st.word) {
      st.over = true;
      var p = award(30);
      feedLine(body, t("swWin", { w: st.word }), "good");
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
      againBtn(body, function () { viewScramble(); });
    } else {
      st.tries--;
      if (st.tries > 0) {
        feedLine(body, t("swWrong", { n: st.tries }), "bad");
        document.getElementById("sw-in").value = "";
      } else {
        st.over = true;
        feedLine(body, t("swLose", { w: st.word }), "bad");
        againBtn(body, function () { viewScramble(); });
      }
    }
  }
  newWord();
}

/* ============================================================
   NORMAL GAME: Star Catcher
   ============================================================ */
function viewStars() {
  var body = mountPanel("stName");
  var st = { col: 4, starC: 0, row: 0, score: 0, miss: 0, live: false, timer: 0 };

  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("stRule")) + "</p>" +
      '<div class="mp-row"><button class="btn" id="st-start" type="button">' +
        esc(t("startBtn")) + "</button></div>" +
      '<div class="mp-score" id="st-line">' + esc(t("stLine", { n: 0, m: 0 })) + "</div>" +
      '<div class="stars-board" id="stars-board"></div>' +
      '<div class="feed" id="g-feed"></div>';
    draw();
    document.getElementById("st-start").onclick = start;
  }
  function draw() {
    var g = document.getElementById("stars-board");
    if (!g) return;
    var h = "", r, c;
    for (r = 0; r < 7; r++) {
      for (c = 0; c < 9; c++) {
        var cls = "st-cell";
        if (r < 6 && st.live && r === st.row && c === st.starC) cls += " star";
        if (r === 6 && c === st.col) cls += " catcher";
        h += '<div class="' + cls + '"></div>';
      }
    }
    g.innerHTML = h;
    var ln = document.getElementById("st-line");
    if (ln) ln.textContent = t("stLine", { n: st.score, m: st.miss });
  }
  function start() {
    st.score = 0;
    st.miss = 0;
    st.live = true;
    st.row = 0;
    st.starC = Math.floor(Math.random() * 9);
    st.timer = setInterval(step, 170);
    document.addEventListener("keydown", onKey);
    draw();
  }
  function onKey(e) {
    if (!document.getElementById("stars-board")) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { if (st.col > 0) st.col--; if (e.preventDefault) e.preventDefault(); }
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { if (st.col < 8) st.col++; if (e.preventDefault) e.preventDefault(); }
    draw();
  }
  function step() {
    if (!document.getElementById("stars-board")) {
      clearInterval(st.timer);
      document.removeEventListener("keydown", onKey);
      return;
    }
    st.row++;
    if (st.row === 6) {
      if (st.starC === st.col) st.score++;
      else st.miss++;
      if (st.miss >= 3) { end(); return; }
      st.row = 0;
      st.starC = Math.floor(Math.random() * 9);
    }
    draw();
  }
  function end() {
    st.live = false;
    clearInterval(st.timer);
    document.removeEventListener("keydown", onKey);
    var prize = award(Math.min(150, st.score * 5));
    feedLine(body, t("stOver", { n: st.score }), "bad");
    if (prize) {
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
    }
    updateHUD();
    var g = document.getElementById("stars-board");
    if (g) g.innerHTML = "";
    againBtn(body, function () { viewStars(); });
  }
  render();
}

/* ============================================================
   NORMAL GAME: Lucky Race
   ============================================================ */
function viewRace() {
  var body = mountPanel("lrName");
  var st = { pos: [0, 0, 0, 0], timer: 0, busy: false };

  function render() {
    var max = points();
    var lanes = "", i;
    for (i = 0; i < 4; i++) {
      lanes += '<div class="race-lane"><div class="race-run" id="lr-r' + i + '">&#9733;</div></div>';
    }
    body.innerHTML =
      '<p class="hint">' + esc(t("lrRule")) + "</p>" +
      '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="lr-bet" type="number" min="0" max="' + max +
        '" value="' + Math.min(10, max) + '"></div>' +
      '<div class="race-board" id="lr-board">' + lanes + "</div>" +
      '<div class="mp-row">' +
        '<button class="btn" type="button" data-p="0">#1</button>' +
        '<button class="btn" type="button" data-p="1">#2</button>' +
        '<button class="btn" type="button" data-p="2">#3</button>' +
        '<button class="btn" type="button" data-p="3">#4</button>' +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    var btns = body.getElementsByClassName("btn");
    for (i = 0; i < btns.length; i++) {
      (function (b) {
        var p = b.getAttribute("data-p");
        if (p === null) return;
        b.onclick = function () { race(parseInt(p, 10)); };
      })(btns[i]);
    }
    for (i = 0; i < 4; i++) move(i, 0);
  }
  function move(i, pos) {
    var el = document.getElementById("lr-r" + i);
    if (el) el.style.left = (pos / 24 * 96) + "%";
  }
  function race(pick4) {
    if (st.busy) return;
    var betEl = document.getElementById("lr-bet");
    var b = parseInt(betEl ? betEl.value : "0", 10);
    if (isNaN(b) || b < 0) b = 0;
    if (b > points()) b = points();
    if (b > 0 && !spend(b)) return;
    st.busy = true;
    st.pos = [0, 0, 0, 0];
    if (owns("tip")) {
      var tipIdx = Math.floor(Math.random() * 4);
      st.pos[tipIdx] = 4;
      feedLine(body, t("raceTip", { n: tipIdx + 1 }), "");
    }
    var i;
    for (i = 0; i < 4; i++) move(i, 0);
    st.timer = setInterval(function () {
      var win = -1;
      for (i = 0; i < 4; i++) {
        st.pos[i] += Math.floor(Math.random() * 3);
        move(i, st.pos[i]);
        if (st.pos[i] >= 24 && win < 0) win = i;
      }
      if (win >= 0) {
        clearInterval(st.timer);
        settle(b, pick4, win);
      }
    }, 130);
  }
  function settle(b, picked, win) {
    var n = win + 1;
    if (win === picked) {
      if (b > 0) {
        credit(b * 3);
        feedLine(body, t("lrWin", { n: n, k: b * 3 }), "gold");
        prizeToast(b * 3);
      } else {
        feedLine(body, t("lrFree", { n: n }), "");
      }
    } else {
      if (b > 0) feedLine(body, t("lrLose", { n: n, b: b }), "bad");
      else feedLine(body, t("lrFree", { n: n }), "");
    }
    st.busy = false;
    updateHUD();
  }
  render();
}

/* ============================================================
   SECRET GAME: Breakout
   ============================================================ */
function viewBreakout() {
  var body = mountPanel("boName");
  var BW = 420, BH = 260;
  var st = { x: 206, y: 180, vx: 3, vy: -4, px: 170, lives: 3, killed: 0, bricks: [], timer: 0 };

  function start() {
    st.x = 206; st.y = 180;
    st.vx = Math.random() < 0.5 ? 3 : -3;
    st.vy = -4;
    st.px = 170;
    st.lives = owns("ball") ? 4 : 3;
    st.killed = 0;
    st.bricks = [];
    var h = '<p class="hint">' + esc(t("boRule")) + "</p>" +
      '<div class="mp-score" id="bo-line"></div>' +
      '<div class="bo-board" id="bo-board">' +
      '<div class="bo-ball" id="bo-ball"></div>' +
      '<div class="bo-pad" id="bo-pad"></div>';
    var b, i;
    for (b = 0; b < 5; b++) {
      for (i = 0; i < 9; i++) {
        st.bricks.push({ x: 4 + i * 46, y: 4 + b * 18, alive: true, id: "bo-b" + (b * 9 + i) });
        h += '<div class="bo-brick br' + b + '" id="bo-b' + (b * 9 + i) +
          '" style="left:' + (4 + i * 46) + "px;top:" + (4 + b * 18) + 'px"></div>';
      }
    }
    h += "</div>" +
      '<div class="mp-row"><button class="btn ghost" type="button" id="bo-l">&#9664;</button>' +
      '<button class="btn ghost" type="button" id="bo-r">&#9654;</button></div>' +
      '<div class="feed" id="g-feed"></div>';
    body.innerHTML = h;
    updateLine();
    document.getElementById("bo-l").onclick = function () { pad(-30); };
    document.getElementById("bo-r").onclick = function () { pad(30); };
    document.addEventListener("keydown", onKey);
    st.timer = setInterval(step, 40);
    drawBall();
  }
  function pad(d) {
    st.px = Math.max(0, Math.min(BW - 80, st.px + d));
    var p = document.getElementById("bo-pad");
    if (p) p.style.left = st.px + "px";
  }
  function onKey(e) {
    if (!document.getElementById("bo-board")) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { pad(-24); if (e.preventDefault) e.preventDefault(); }
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { pad(24); if (e.preventDefault) e.preventDefault(); }
  }
  function drawBall() {
    var el = document.getElementById("bo-ball");
    if (el) { el.style.left = st.x + "px"; el.style.top = st.y + "px"; }
    var p = document.getElementById("bo-pad");
    if (p) p.style.left = st.px + "px";
    updateLine();
  }
  function updateLine() {
    var left = 0, i;
    for (i = 0; i < st.bricks.length; i++) if (st.bricks[i].alive) left++;
    var ln = document.getElementById("bo-line");
    if (ln) ln.textContent = t("boLine", { n: st.lives, m: left });
    return left;
  }
  function step() {
    if (!document.getElementById("bo-board")) {
      clearInterval(st.timer);
      document.removeEventListener("keydown", onKey);
      return;
    }
    st.x += st.vx;
    st.y += st.vy;
    if (st.x < 0) { st.x = 0; st.vx = Math.abs(st.vx); }
    if (st.x > BW - 8) { st.x = BW - 8; st.vx = -Math.abs(st.vx); }
    if (st.y < 0) { st.y = 0; st.vy = Math.abs(st.vy); }
    if (st.y >= BH - 30 && st.y <= BH - 16 && st.x + 8 >= st.px && st.x <= st.px + 80) {
      st.vy = -Math.abs(st.vy);
      st.vx += (st.x - (st.px + 40)) / 20;
      if (st.vx > 6) st.vx = 6;
      if (st.vx < -6) st.vx = -6;
    }
    if (st.y > BH - 14) {
      st.lives--;
      if (st.lives <= 0) { end(false); return; }
      st.x = 206; st.y = 180;
      st.vx = Math.random() < 0.5 ? 3 : -3;
      st.vy = -4;
    }
    var i;
    for (i = 0; i < st.bricks.length; i++) {
      var br = st.bricks[i];
      if (!br.alive) continue;
      if (st.x + 8 > br.x && st.x < br.x + 44 && st.y + 8 > br.y && st.y < br.y + 16) {
        br.alive = false;
        st.vy = -st.vy;
        st.killed++;
        var bel = document.getElementById(br.id);
        if (bel) bel.style.visibility = "hidden";
        break;
      }
    }
    drawBall();
    if (updateLine() === 0) { end(true); return; }
  }
  function end(won) {
    clearInterval(st.timer);
    document.removeEventListener("keydown", onKey);
    var prize = won ? award(Math.min(250, st.killed * 6)) : award(Math.min(60, st.killed * 2));
    feedLine(body, won ? t("boWin") : t("boLose"), won ? "good" : "bad");
    if (prize) {
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
    }
    updateHUD();
    againBtn(body, function () { viewBreakout(); });
  }
  renderStart();
  function renderStart() {
    body.innerHTML =
      '<p class="hint">' + esc(t("boRule")) + "</p>" +
      '<div class="mp-row"><button class="btn" id="bo-go" type="button">' +
        esc(t("startBtn")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("bo-go").onclick = start;
  }
}


/* ============================================================
   SECRET GAME: Penalty Shootout
   ============================================================ */
function viewPenalty() {
  var body = mountPanel("peName");
  var st = { ys: 0, as: 0, round: 0, phase: "k", over: false };

  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("peRule")) + "</p>" +
      '<div class="mp-score" id="pe-line"></div>' +
      '<div class="mp-row">' +
        '<button class="btn" type="button" data-d="1">' + esc(t("peL")) + "</button>" +
        '<button class="btn" type="button" data-d="2">' + esc(t("peC")) + "</button>" +
        '<button class="btn" type="button" data-d="3">' + esc(t("peR")) + "</button>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    var btns = body.getElementsByClassName("btn");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        var d = b.getAttribute("data-d");
        if (d === null) return;
        b.onclick = function () { act(parseInt(d, 10)); };
      })(btns[i]);
    }
    updateLine();
  }
  function updateLine() {
    var el = document.getElementById("pe-line");
    if (el) el.textContent = t("peStatus", { a: st.ys, b: st.as, r: Math.min(st.round + 1, 5) });
  }
  function act(pick) {
    if (st.over) return;
    if (st.phase === "k") {
      var keeper = ri(1, 3);
      if (keeper === pick) feedLine(body, t("peSaved"), "bad");
      else { st.ys++; feedLine(body, t("peGoal"), "good"); }
      st.phase = "s";
    } else {
      var shot = ri(1, 3);
      if (shot === pick) feedLine(body, t("peSaved"), "good");
      else { st.as++; feedLine(body, t("peGoal"), "bad"); }
      st.phase = "k";
      st.round++;
      updateLine();
      if (st.round >= 5) finish();
    }
    updateLine();
  }
  function finish() {
    st.over = true;
    if (st.ys > st.as) {
      var p = award(60);
      feedLine(body, t("peWin", { a: st.ys, b: st.as }), "good");
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
    } else if (st.ys < st.as) {
      feedLine(body, t("peLose", { a: st.ys, b: st.as }), "bad");
    } else {
      var p2 = award(20);
      feedLine(body, t("peTie", { a: st.ys, b: st.as }), "");
      feedLine(body, t("prizeWon", { n: p2 }), "gold");
    }
    updateHUD();
    againBtn(body, function () { viewPenalty(); });
  }
  render();
}

/* ============================================================
   SECRET GAME: Lotto
   ============================================================ */
function viewLotto() {
  var body = mountPanel("knName");
  var st = { sel: [], drawn: [], busy: false };

  function render() {
    var max = points();
    var grid = "", i;
    for (i = 1; i <= 20; i++) {
      grid += '<button class="kn-num' + (st.sel.indexOf(i) !== -1 ? " sel" : "") +
        '" type="button" data-n="' + i + '">' + i + "</button>";
    }
    body.innerHTML =
      '<p class="hint">' + esc(t("knRule")) + "</p>" +
      '<div class="mp-score" id="kn-line">' + esc(t("knPicked", { n: st.sel.length })) + "</div>" +
      '<div class="kn-grid">' + grid + "</div>" +
      '<div class="row"><span class="hint">' + esc(t("betLbl")) + "</span>" +
        '<input class="num-input" id="kn-bet" type="number" min="0" max="' + max +
        '" value="' + Math.min(10, max) + '"></div>' +
      '<div class="mp-row"><button class="btn" id="kn-go" type="button">' +
        esc(t("knDraw")) + "</button></div>" +
      '<div class="feed" id="g-feed"></div>';
    var cells = body.getElementsByClassName("kn-num");
    for (i = 0; i < cells.length; i++) {
      (function (b) {
        b.onclick = function () { toggleNum(parseInt(b.getAttribute("data-n"), 10)); };
      })(cells[i]);
    }
    document.getElementById("kn-go").onclick = draw;
  }
  function toggleNum(n) {
    if (st.busy) return;
    var at = st.sel.indexOf(n);
    if (at !== -1) st.sel.splice(at, 1);
    else if (st.sel.length < 5) st.sel.push(n);
    else return;
    var ln = document.getElementById("kn-line");
    if (ln) ln.textContent = t("knPicked", { n: st.sel.length });
    var cells = body.getElementsByClassName("kn-num");
    for (var i = 0; i < cells.length; i++) {
      var v = parseInt(cells[i].getAttribute("data-n"), 10);
      cells[i].className = "kn-num" + (st.sel.indexOf(v) !== -1 ? " sel" : "");
    }
  }
  function draw() {
    if (st.busy) return;
    if (st.sel.length !== 5) { feedLine(body, t("knNeed"), "bad"); return; }
    var betEl = document.getElementById("kn-bet");
    var b = parseInt(betEl ? betEl.value : "0", 10);
    if (isNaN(b) || b < 0) b = 0;
    if (b > points()) b = points();
    if (b > 0 && !spend(b)) return;
    st.busy = true;
    var pool = [], i;
    for (i = 1; i <= 20; i++) pool.push(i);
    shuffle(pool);
    st.drawn = pool.slice(0, 10);
    st.drawn.sort(function (x, y) { return x - y; });
    var out = "";
    var n = 0;
    var iv = setInterval(function () {
      n++;
      feedLine(body, t("knDrawn", { n: st.drawn[n - 1] }), "");
      if (n >= 10) {
        clearInterval(iv);
        settle(b);
        st.busy = false;
      }
    }, 180);
  }
  function settle(b) {
    var m = 0, i;
    for (i = 0; i < st.sel.length; i++) {
      if (st.drawn.indexOf(st.sel[i]) !== -1) m++;
    }
    if (m >= 5) { credit(b * 25); feedLine(body, t("knWin", { n: b * 25, m: m }), "gold"); if (b > 0) prizeToast(b * 25); }
    else if (m === 4) { credit(b * 6); feedLine(body, t("knWin", { n: b * 6, m: m }), "good"); }
    else if (m === 3) { credit(b * 2); feedLine(body, t("knWin", { n: b * 2, m: m }), ""); }
    else { feedLine(body, t("knLose", { m: m, b: b }), "bad"); }
    updateHUD();
  }
  render();
}


/* ============================================================
   RUSSIAN ROULETTE (solo vs bot) - clean, no blood
   Revolver UI. Buttons: SPIN (once per move), SHOT, SHOT <opponent>
   ============================================================ */
function viewRR() {
  var body = mountPanel("rrName");
  var botName = t("botName");
  var st = {
    chamber: Math.floor(Math.random() * 6),
    pos: 0,
    over: false,
    spunThisMove: false,
    waiting: false,
    hammer: false
  };

  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("rrRule")) + "</p>" +
      '<div class="mp-score" id="rr-line"></div>' +
      '<div class="rr-gun" id="rr-gun">' +
        '        <div class="rr-stage">' +
        '          <svg class="rr-svg" id="rr-rev" viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '            <defs>' +
        '              <linearGradient id="rrSteel" x1="0" y1="0" x2="0" y2="1">' +
        '                <stop offset="0%" stop-color="#c8c8c8"/>' +
        '                <stop offset="35%" stop-color="#7a7a7a"/>' +
        '                <stop offset="70%" stop-color="#3a3a3a"/>' +
        '                <stop offset="100%" stop-color="#1a1a1a"/>' +
        '              </linearGradient>' +
        '              <linearGradient id="rrSteelH" x1="0" y1="0" x2="1" y2="0">' +
        '                <stop offset="0%" stop-color="#9a9a9a"/>' +
        '                <stop offset="50%" stop-color="#555"/>' +
        '                <stop offset="100%" stop-color="#2a2a2a"/>' +
        '              </linearGradient>' +
        '              <linearGradient id="rrWood" x1="0" y1="0" x2="1" y2="1">' +
        '                <stop offset="0%" stop-color="#8b5a2b"/>' +
        '                <stop offset="40%" stop-color="#5c3a1e"/>' +
        '                <stop offset="100%" stop-color="#2a1608"/>' +
        '              </linearGradient>' +
        '              <radialGradient id="rrCylGrad" cx="40%" cy="35%" r="65%">' +
        '                <stop offset="0%" stop-color="#8a8a8a"/>' +
        '                <stop offset="55%" stop-color="#3d3d3d"/>' +
        '                <stop offset="100%" stop-color="#151515"/>' +
        '              </radialGradient>' +
        '              <filter id="rrShadow" x="-20%" y="-20%" width="140%" height="140%">' +
        '                <feDropShadow dx="3" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.55"/>' +
        '              </filter>' +
        '            </defs>' +
        '            <g filter="url(#rrShadow)">' +
        '              <!-- grip -->' +
        '              <path d="M355 128' +
        '                       C358 128 362 130 368 138' +
        '                       L410 210' +
        '                       C414 218 412 228 402 232' +
        '                       L348 245' +
        '                       C338 248 328 242 324 230' +
        '                       L310 168' +
        '                       C308 155 318 140 335 132' +
        '                       Z" fill="url(#rrWood)" stroke="#1a0e06" stroke-width="2"/>' +
        '              <!-- grip checkering lines -->' +
        '              <path d="M340 150 L390 220 M348 148 L398 218 M356 146 L404 214' +
        '                       M335 160 L385 230 M345 165 L392 228" stroke="#3a2210" stroke-width="1" opacity="0.45"/>' +
        '              <circle cx="368" cy="188" r="6" fill="#888" stroke="#222" stroke-width="1"/>' +
        '              <line x1="363" y1="188" x2="373" y2="188" stroke="#222" stroke-width="1.5"/>' +
        '' +
        '              <!-- trigger guard -->' +
        '              <path d="M300 145' +
        '                       C300 145 298 175 312 188' +
        '                       C322 196 340 194 348 180' +
        '                       L348 155"' +
        '                    fill="none" stroke="url(#rrSteelH)" stroke-width="5" stroke-linecap="round"/>' +
        '' +
        '              <!-- trigger -->' +
        '              <g id="rr-trig">' +
        '                <path d="M318 148 L322 148 L326 175 C326 180 320 182 318 178 Z" fill="#555" stroke="#222" stroke-width="1"/>' +
        '              </g>' +
        '' +
        '              <!-- frame body -->' +
        '              <path d="M175 70' +
        '                       L300 70' +
        '                       C320 70 340 78 348 95' +
        '                       L355 125' +
        '                       L348 145' +
        '                       L300 155' +
        '                       L210 155' +
        '                       C190 155 175 140 175 120' +
        '                       Z" fill="url(#rrSteel)" stroke="#111" stroke-width="1.5"/>' +
        '              <!-- top strap -->' +
        '              <path d="M180 70 L295 70 C300 70 305 72 305 78 L180 78 Z" fill="#9a9a9a" opacity="0.5"/>' +
        '              <!-- side plate rivet -->' +
        '              <circle cx="250" cy="110" r="3" fill="#666" stroke="#222"/>' +
        '' +
        '              <!-- barrel -->' +
        '              <path d="M10 88' +
        '                       L175 88' +
        '                       L175 118' +
        '                       L18 118' +
        '                       C8 118 4 112 4 103' +
        '                       C4 94 8 88 10 88' +
        '                       Z" fill="url(#rrSteel)" stroke="#111" stroke-width="1.5"/>' +
        '              <!-- barrel rib -->' +
        '              <path d="M20 82 L160 82 L160 88 L20 88 Z" fill="#8a8a8a" stroke="#333" stroke-width="0.8"/>' +
        '              <!-- front sight -->' +
        '              <path d="M28 74 L34 74 L33 82 L29 82 Z" fill="#bbb" stroke="#333" stroke-width="0.6"/>' +
        '              <!-- muzzle hole -->' +
        '              <ellipse cx="10" cy="103" rx="6" ry="9" fill="#0a0a0a" stroke="#333" stroke-width="1"/>' +
        '              <ellipse cx="10" cy="103" rx="3.5" ry="5.5" fill="#000"/>' +
        '' +
        '              <!-- ejector rod housing under barrel -->' +
        '              <rect x="55" y="118" width="95" height="7" rx="2" fill="#4a4a4a" stroke="#222" stroke-width="0.8"/>' +
        '' +
        '              <!-- cylinder crane / window recess -->' +
        '              <circle cx="210" cy="112" r="42" fill="#0d0d0d" stroke="#2a2a2a" stroke-width="3"/>' +
        '              <circle cx="210" cy="112" r="42" fill="none" stroke="#555" stroke-width="1.5" opacity="0.6"/>' +
        '' +
        '              <!-- cylinder group (rotates) -->' +
        '              <g id="rr-cyl" transform="translate(210,112)">' +
        '                <circle r="36" fill="url(#rrCylGrad)" stroke="#111" stroke-width="2"/>' +
        '                <!-- flutes -->' +
        '                <g stroke="#111" stroke-width="1.2" opacity="0.5" fill="none">' +
        '                  <path d="M0 -36 Q8 -20 0 -8"/>' +
        '                  <path d="M31 -18 Q18 -12 8 -4"/>' +
        '                  <path d="M31 18 Q18 12 8 4"/>' +
        '                  <path d="M0 36 Q8 20 0 8"/>' +
        '                  <path d="M-31 18 Q-18 12 -8 4"/>' +
        '                  <path d="M-31 -18 Q-18 -12 -8 -4"/>' +
        '                </g>' +
        '                <!-- chambers -->' +
        '                <g id="rr-chambers">' +
        '                  <circle class="rr-ch" data-i="0" cx="0" cy="-22" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="1" cx="19" cy="-11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="2" cx="19" cy="11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="3" cx="0" cy="22" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="4" cx="-19" cy="11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="5" cx="-19" cy="-11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                </g>' +
        '                <!-- center pin -->' +
        '                <circle r="5" fill="#bbb" stroke="#333" stroke-width="1"/>' +
        '                <circle r="2" fill="#555"/>' +
        '              </g>' +
        '' +
        '              <!-- hammer -->' +
        '              <g id="rr-hammer" transform="translate(318,78)">' +
        '                <path d="M0 8' +
        '                         L4 0' +
        '                         L12 -6' +
        '                         L16 -4' +
        '                         L14 4' +
        '                         L10 28' +
        '                         L2 30' +
        '                         L0 20' +
        '                         Z" fill="url(#rrSteel)" stroke="#111" stroke-width="1.2"/>' +
        '                <!-- spur -->' +
        '                <path d="M4 0 L10 -10 L16 -6 L12 -2 Z" fill="#aaa" stroke="#222" stroke-width="0.8"/>' +
        '              </g>' +
        '            </g>' +
        '' +
        '            <!-- muzzle flash (hidden by default) -->' +
        '            <g id="rr-flash" opacity="0" pointer-events="none">' +
        '              <ellipse cx="8" cy="103" rx="22" ry="16" fill="#fff6a0" opacity="0.95"/>' +
        '              <ellipse cx="8" cy="103" rx="12" ry="9" fill="#fff"/>' +
        '              <path d="M8 103 L-30 90" stroke="#ffd24a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
        '              <path d="M8 103 L-34 103" stroke="#ffe080" stroke-width="5" stroke-linecap="round" opacity="0.9"/>' +
        '              <path d="M8 103 L-30 116" stroke="#ffd24a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
        '              <ellipse class="rr-smoke-svg" cx="-5" cy="95" rx="18" ry="12" fill="#bbb" opacity="0.35"/>' +
        '            </g>' +
        '          </svg>' +
        '        </div>' +
        '      </div>' +
      '<div class="mp-row rr-btns">' +
        '<button class="btn ghost" id="rr-spin" type="button">' + esc(t("rrSpin")) + "</button>" +
        '<button class="btn gold" id="rr-shot" type="button">' + esc(t("rrShot")) + "</button>" +
        '<button class="btn" id="rr-shot-opp" type="button">' + esc(t("rrShotOpp", { p: botName })) + "</button>" +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    document.getElementById("rr-spin").onclick = function () {
      if (st.over || st.waiting || st.spunThisMove) return;
      doSpin(false);
    };
    document.getElementById("rr-shot").onclick = function () {
      if (st.over || st.waiting) return;
      doShot(false, false);
    };
    document.getElementById("rr-shot-opp").onclick = function () {
      if (st.over || st.waiting) return;
      doShot(false, true);
    };
    paint();
  }

  function paint() {
    var line = document.getElementById("rr-line");
    if (line) line.textContent = t("rrStatus", { n: st.pos, s: st.spunThisMove ? 1 : 0 });
    var cyl = document.getElementById("rr-cyl");
    if (cyl) {
      var base = "translate(210,112) rotate(" + (st.pos * 60) + ")";
      cyl.setAttribute("transform", base);
      var ch = cyl.querySelectorAll(".rr-ch");
      for (var i = 0; i < ch.length; i++) {
        ch[i].setAttribute("fill", "#0a0a0a");
        ch[i].setAttribute("stroke", "#666");
      }
    }
    var hammer = document.getElementById("rr-hammer");
    if (hammer) {
      hammer.setAttribute("transform", st.hammer ? "translate(318,78) rotate(-42)" : "translate(318,78)");
    }
    var spinB = document.getElementById("rr-spin");
    var shotB = document.getElementById("rr-shot");
    var oppB = document.getElementById("rr-shot-opp");
    var busy = st.over || st.waiting;
    if (spinB) spinB.disabled = busy || st.spunThisMove;
    if (shotB) shotB.disabled = busy;
    if (oppB) oppB.disabled = busy;
  }

  function flashBang() {
    var f = document.getElementById("rr-flash");
    var rev = document.getElementById("rr-rev");
    var ham = document.getElementById("rr-hammer");
    var trig = document.getElementById("rr-trig");
    if (f) {
      f.setAttribute("opacity", "1");
      setTimeout(function () { if (f) f.setAttribute("opacity", "0"); }, 320);
    }
    if (rev) {
      rev.classList.remove("recoil");
      void rev.offsetWidth;
      rev.classList.add("recoil");
      setTimeout(function () { if (rev) rev.classList.remove("recoil"); }, 360);
    }
    if (ham) {
      ham.setAttribute("transform", "translate(318,78) rotate(10)");
      setTimeout(function () {
        if (ham) ham.setAttribute("transform", "translate(318,78)");
      }, 160);
    }
    if (trig) {
      trig.setAttribute("transform", "rotate(20 320 148)");
      setTimeout(function () { if (trig) trig.removeAttribute("transform"); }, 180);
    }
  }

  function doSpin(isBot) {
    st.chamber = Math.floor(Math.random() * 6);
    st.pos = 0;
    st.spunThisMove = true;
    var who = isBot ? botName : t("bjYou");
    feedLine(body, t("rrSpun", { who: who }), "");
    var cyl = document.getElementById("rr-cyl");
    var rev = document.getElementById("rr-rev");
    if (rev) {
      rev.classList.remove("spin-kick");
      void rev.offsetWidth;
      rev.classList.add("spin-kick");
      setTimeout(function () { if (rev) rev.classList.remove("spin-kick"); }, 520);
    }
    if (cyl) {
      var start = performance.now();
      var dur = 750;
      function frame(now) {
        var p = Math.min(1, (now - start) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        var ang = ease * 1080;
        cyl.setAttribute("transform", "translate(210,112) rotate(" + ang + ")");
        if (p < 1) requestAnimationFrame(frame);
        else paint();
      }
      requestAnimationFrame(frame);
    } else paint();
  }

  function endRound(playerWins) {
    st.over = true;
    st.waiting = false;
    paint();
    if (playerWins) {
      var p = award(35);
      feedLine(body, t("rrWin"), "good");
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    } else {
      feedLine(body, t("rrLose"), "bad");
    }
    againBtn(body, function () { viewRR(); });
  }

  function doShot(isBotActor, targetOpp) {
    if (st.over) return;
    st.hammer = true;
    paint();
    var actorName = isBotActor ? botName : t("bjYou");
    /* targetOpp from actor's view: true = aim at the other side */
    var targetIsHuman = isBotActor ? targetOpp : !targetOpp;
    var targetName = targetIsHuman ? t("bjYou") : botName;

    var naturalBang = ((st.pos % 6) === st.chamber);
    var bang;
    if (save.rrRig) {
      /* player never loses, bot always loses when targeted */
      bang = targetIsHuman ? false : true;
    } else {
      bang = naturalBang;
    }

    setTimeout(function () {
      st.hammer = false;
      var trig = document.getElementById("rr-trig");
      var ham = document.getElementById("rr-hammer");
      if (bang) {
        flashBang();
        feedLine(body, t("rrBangAt", { who: actorName, target: targetName }), "bad");
        endRound(!targetIsHuman);
        return;
      }
      /* dry click: hammer falls without flash */
      if (ham) {
        ham.setAttribute("transform", "translate(318,78) rotate(10)");
        setTimeout(function () { if (ham) ham.setAttribute("transform", "translate(318,78)"); }, 160);
      }
      if (trig) {
        trig.setAttribute("transform", "rotate(18 320 148)");
        setTimeout(function () { if (trig) trig.removeAttribute("transform"); }, 160);
      }
      feedLine(body, t("rrClickAt", { who: actorName, target: targetName }), "good");
      st.pos++;
      st.spunThisMove = false;
      paint();
      if (!isBotActor) {
        st.waiting = true;
        paint();
        setTimeout(botTurn, 750);
      } else {
        st.waiting = false;
        paint();
      }
    }, 240);
  }

  function botTurn() {
    if (st.over) return;
    st.waiting = false;
    /* bot: at most one spin, then usually shot self, sometimes shot player */
    var willSpin = !st.spunThisMove && Math.random() < 0.25;
    if (willSpin) {
      doSpin(true);
      setTimeout(function () {
        if (st.over) return;
        var atPlayer = Math.random() < 0.35;
        doShot(true, atPlayer);
      }, 700);
    } else {
      var atPlayer = Math.random() < 0.35;
      doShot(true, atPlayer);
    }
  }

  render();
}

/* ============================================================
   SECRET GAME: Matchsticks (nim)
   ============================================================ */
function viewNim() {
  var body = mountPanel("nimName");
  var st = { left: 21, over: false };

  function sticksStr() {
    var s = "", i;
    for (i = 0; i < st.left; i++) s += "|";
    return s;
  }
  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("nimRule")) + "</p>" +
      '<div class="mp-score" id="nim-line"></div>' +
      '<div class="nim-sticks" id="nim-sticks"></div>' +
      '<div class="mp-row">' +
        '<button class="btn" type="button" data-t="1">1</button>' +
        '<button class="btn" type="button" data-t="2">2</button>' +
        '<button class="btn" type="button" data-t="3">3</button>' +
      "</div>" +
      '<div class="feed" id="g-feed"></div>';
    var btns = body.getElementsByClassName("btn");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        var tt = b.getAttribute("data-t");
        if (tt === null) return;
        b.onclick = function () { take(parseInt(tt, 10)); };
      })(btns[i]);
    }
    update();
  }
  function update() {
    var l = document.getElementById("nim-line");
    if (l) l.textContent = t("nimLeft", { n: st.left });
    var s = document.getElementById("nim-sticks");
    if (s) s.textContent = sticksStr();
  }
  function take(n) {
    if (st.over) return;
    if (n > st.left) return;
    st.left -= n;
    feedLine(body, t("nimYou", { n: n, m: st.left }), "");
    if (st.left === 0) { win(); return; }
    update();
    setTimeout(function () {
      var ai = st.left % 4 === 0 ? 1 + Math.floor(Math.random() * 3) : st.left % 4;
      if (ai > st.left) ai = st.left;
      st.left -= ai;
      feedLine(body, t("nimAi", { n: ai, m: st.left }), "bad");
      if (st.left === 0) { lose(); return; }
      update();
    }, 550);
  }
  function win() {
    st.over = true;
    update();
    var p = award(30);
    feedLine(body, t("nimWin"), "good");
    feedLine(body, t("prizeWon", { n: p }), "gold");
    prizeToast(p);
    updateHUD();
    againBtn(body, function () { viewNim(); });
  }
  function lose() {
    st.over = true;
    update();
    feedLine(body, t("nimLose"), "bad");
    againBtn(body, function () { viewNim(); });
  }
  render();
}

/* ============================================================
   SECRET GAME: Depth Charge
   ============================================================ */
function viewDepth() {
  var body = mountPanel("dcName");
  var st = { sub: [], shots: 12, hit: {}, over: false };

  function placeSub() {
    st.sub = [];
    var horiz = Math.random() < 0.5;
    var r = ri(0, horiz ? 7 : 5);
    var c = ri(0, horiz ? 5 : 7);
    for (var i = 0; i < 3; i++) {
      st.sub.push(horiz ? (r * 8 + c + i) : ((r + i) * 8 + c));
    }
  }
  function render() {
    placeSub();
    st.shots = 12;
    st.hit = {};
    st.over = false;
    body.innerHTML =
      '<p class="hint">' + esc(t("dcRule")) + "</p>" +
      '<div class="mp-score" id="dc-line"></div>' +
      '<div class="depth-grid" id="dc-grid"></div>' +
      '<div class="feed" id="g-feed"></div>';
    var g = document.getElementById("dc-grid");
    var h = "", i;
    for (i = 0; i < 64; i++) h += '<button class="dc-cell" type="button" data-i="' + i + '"></button>';
    g.innerHTML = h;
    var cells = g.getElementsByClassName("dc-cell");
    for (i = 0; i < cells.length; i++) {
      (function (el) {
        el.onclick = function () { fire(parseInt(el.getAttribute("data-i"), 10)); };
      })(cells[i]);
    }
    updateLine();
  }
  function updateLine() {
    var el = document.getElementById("dc-line");
    if (el) el.textContent = t("dcLeft", { n: st.shots });
  }
  function fire(i) {
    if (st.over || st.hit[i]) return;
    st.shots--;
    var cell = document.getElementById("dc-grid").getElementsByClassName("dc-cell")[i];
    if (st.sub.indexOf(i) !== -1) {
      st.hit[i] = "x";
      if (cell) { cell.className = "dc-cell hit"; cell.textContent = "X"; }
      var all = true, k;
      for (k = 0; k < 3; k++) if (st.hit[st.sub[k]] !== "x") all = false;
      if (all) {
        st.over = true;
        updateLine();
        var p = award(70);
        feedLine(body, t("dcWin", { n: st.shots }), "good");
        feedLine(body, t("prizeWon", { n: p }), "gold");
        prizeToast(p);
        updateHUD();
        againBtn(body, function () { viewDepth(); });
        return;
      }
      feedLine(body, t("dcHit"), "good");
    } else {
      st.hit[i] = ".";
      if (cell) { cell.className = "dc-cell miss"; cell.textContent = "."; }
      feedLine(body, t("dcMiss"), "");
    }
    if (st.shots <= 0) {
      st.over = true;
      updateLine();
      var p2 = award(10);
      feedLine(body, t("dcLose"), "bad");
      feedLine(body, t("prizeWon", { n: p2 }), "gold");
      updateHUD();
      againBtn(body, function () { viewDepth(); });
      return;
    }
    updateLine();
  }
  render();
}

/* ============================================================
   SECRET GAME: 15 Puzzle
   ============================================================ */
function viewP15() {
  var body = mountPanel("p15Name");
  var st = { t: [], moves: 0, over: false };

  function ordered() {
    for (var i = 0; i < 15; i++) if (st.t[i] !== i + 1) return false;
    return st.t[15] === 0;
  }
  function scramble() {
    st.t = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
    st.moves = 0;
    st.over = false;
    for (var n = 0; n < 100; n++) {
      var blank = st.t.indexOf(0);
      var br = Math.floor(blank / 4), bc = blank % 4;
      var opts = [];
      if (br > 0) opts.push(blank - 4);
      if (br < 3) opts.push(blank + 4);
      if (bc > 0) opts.push(blank - 1);
      if (bc < 3) opts.push(blank + 1);
      var pickI = opts[Math.floor(Math.random() * opts.length)];
      st.t[blank] = st.t[pickI];
      st.t[pickI] = 0;
    }
    if (ordered()) scramble();
  }
  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("p15Rule")) + "</p>" +
      '<div class="mp-score" id="p15-line">' + esc(t("p15Moves", { n: st.moves })) + "</div>" +
      '<div class="p15-grid" id="p15-grid"></div>' +
      '<div class="feed" id="g-feed"></div>';
    paint();
  }
  function paint() {
    var g = document.getElementById("p15-grid");
    var h = "", i;
    for (i = 0; i < 16; i++) {
      var v = st.t[i];
      h += '<button class="p15-tile' + (v === 0 ? " blank" : "") +
        '" type="button" data-i="' + i + '">' + (v === 0 ? "" : v) + "</button>";
    }
    g.innerHTML = h;
    var cells = g.getElementsByClassName("p15-tile");
    for (i = 0; i < cells.length; i++) {
      (function (el) {
        el.onclick = function () { slide(parseInt(el.getAttribute("data-i"), 10)); };
      })(cells[i]);
    }
    var ln = document.getElementById("p15-line");
    if (ln) ln.textContent = t("p15Moves", { n: st.moves });
  }
  function slide(i) {
    if (st.over) return;
    var blank = st.t.indexOf(0);
    var ok = (Math.abs(Math.floor(i / 4) - Math.floor(blank / 4)) === 1 && (i % 4) === (blank % 4)) ||
      (Math.abs((i % 4) - (blank % 4)) === 1 && Math.floor(i / 4) === Math.floor(blank / 4));
    if (!ok) { feedLine(body, t("p15Ill"), "bad"); return; }
    st.t[blank] = st.t[i];
    st.t[i] = 0;
    st.moves++;
    if (ordered()) {
      st.over = true;
      var m = st.moves;
      var prize = award(m <= 80 ? 50 : (m <= 140 ? 25 : 10));
      feedLine(body, t("p15Win", { n: m }), "good");
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
      updateHUD();
      paint();
      againBtn(body, function () { viewP15(); });
      return;
    }
    paint();
  }
  scramble();
  render();
}


function viewCarDodge() {
  var body = mountPanel("cdName");
  var st = { col: 4, hazards: [], raw: 0, level: 1, tick: 240,
             live: false, timer: null, startT: 0, lastScoreT: 0,
             rows: 7, lanes: 9 };

  function render() {
    body.innerHTML =
      '<p class="hint">' + esc(t("cdRule")) + "</p>" +
      '<div class="mp-row"><button class="btn" id="cd-start" type="button">' +
        esc(t("startBtn")) + "</button></div>" +
      '<div class="mp-score" id="cd-line">' +
        esc(t("cdLine", { n: 0, lv: 1, s: 0 })) + "</div>" +
      '<div class="cd-board" id="cd-board"></div>' +
      '<div class="feed" id="g-feed"></div>';
    draw();
    document.getElementById("cd-start").onclick = start;
  }
  function draw() {
    var g = document.getElementById("cd-board");
    if (!g) return;
    var h = "", r, c, i;
    for (r = 0; r < st.rows; r++) {
      for (c = 0; c < st.lanes; c++) {
        var cls = "cd-cell";
        if (r === st.rows - 1 && c === st.col) {
          cls += " player";
        } else {
          for (i = 0; i < st.hazards.length; i++) {
            var hz = st.hazards[i];
            if (hz.r === r && hz.c === c) {
              cls += hz.kind === 0 ? " car" : " rock";
              break;
            }
          }
        }
        h += '<div class="' + cls + '"></div>';
      }
    }
    g.innerHTML = h;
    var ln = document.getElementById("cd-line");
    if (ln) {
      ln.textContent = t("cdLine", {
        n: st.raw, lv: st.level,
        s: st.live ? Math.floor((Date.now() - st.startT) / 1000) : 0
      });
    }
  }
  function start() {
    st.col = 4; st.hazards = []; st.raw = 0; st.level = 1; st.tick = 240;
    st.live = true; st.startT = Date.now(); st.lastScoreT = 0;
    document.removeEventListener("keydown", onKey);
    document.addEventListener("keydown", onKey);
    schedule();
    draw();
  }
  function onKey(e) {
    if (!document.getElementById("cd-board")) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      if (st.col > 0) st.col--;
      if (e.preventDefault) e.preventDefault();
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      if (st.col < st.lanes - 1) st.col++;
      if (e.preventDefault) e.preventDefault();
    }
    draw();
  }
  function schedule() {
    st.timer = setTimeout(step, st.tick);
  }
  function step() {
    if (!document.getElementById("cd-board")) { cleanup(); return; }
    var now = Date.now() - st.startT;
    if (now - st.lastScoreT >= 3000) {
      st.lastScoreT += 3000;
      st.raw++;
    }
    var lvl = Math.floor(now / 10000) + 1;
    if (lvl > st.level) {
      st.level = lvl;
      st.tick = Math.max(70, 240 - 25 * (st.level - 1));
    }
    var moved = [], i;
    for (i = 0; i < st.hazards.length; i++) {
      var hz = st.hazards[i];
      hz.r++;
      if (hz.r === st.rows - 1 && hz.c === st.col) { end(); return; }
      if (hz.r < st.rows) moved.push(hz);
    }
    st.hazards = moved;
    var chance = Math.min(0.55, 0.16 + 0.04 * st.level);
    if (Math.random() < chance) {
      var c = Math.floor(Math.random() * st.lanes);
      var blocked = false;
      for (i = 0; i < st.hazards.length; i++) {
        if (st.hazards[i].r === 0 && st.hazards[i].c === c) { blocked = true; break; }
      }
      if (!blocked) {
        st.hazards.push({ r: 0, c: c, kind: Math.random() < 0.6 ? 0 : 1 });
      }
    }
    draw();
    schedule();
  }
  function cleanup() {
    if (st.timer) clearTimeout(st.timer);
    document.removeEventListener("keydown", onKey);
  }
  function end() {
    st.live = false;
    cleanup();
    var secs = Math.floor((Date.now() - st.startT) / 1000);
    var final = Math.floor(st.raw * 1.5);
    feedLine(body, t("cdCrash", { s: secs, n: st.raw }), "bad");
    feedLine(body, t("cdFinal", { n: final }), "gold");
    var prize = award(final);
    if (prize) {
      feedLine(body, t("prizeWon", { n: prize }), "gold");
      prizeToast(prize);
    }
    updateHUD();
    var g = document.getElementById("cd-board");
    if (g) g.innerHTML = "";
    againBtn(body, function () { viewCarDodge(); });
  }
  render();
}

var BONUS_GAMES = [
  { icon: "\u23F1", name: "rxName", desc: "rxDesc", view: viewReaction },
  { icon: "\uD83C\uDFB2", name: "diceName", desc: "diceDesc", view: viewDice },
  { icon: "\uD83C\uDFB0", name: "slotName", desc: "slotDesc", view: viewSlots },
  { icon: "\uD83E\uDE99", name: "dodName", desc: "dodDesc", view: viewDouble },
  { icon: "\u2328", name: "typeName", desc: "typeDesc", view: viewTyping },
  { icon: "\uD83E\uDDE0", name: "mmName", desc: "mmDesc", view: viewMastermind },
  { icon: "\u26F6", name: "hanoiName", desc: "hanoiDesc", view: viewHanoi },
  { icon: "\uD83C\uDFB2", name: "plName", desc: "plDesc", view: viewPlinko },
  { icon: "\u258C", name: "boName", desc: "boDesc", view: viewBreakout },
  { icon: "\u26BD", name: "peName", desc: "peDesc", view: viewPenalty, mp: "pe" },
  { icon: "\u2660", name: "knName", desc: "knDesc", view: viewLotto },
  { icon: "\u2665", name: "nimName", desc: "nimDesc", view: viewNim, mp: "nim" },
  { icon: "\u2693", name: "dcName", desc: "dcDesc", view: viewDepth },
  { icon: "\u2261", name: "p15Name", desc: "p15Desc", view: viewP15 },
  { icon: "\uD83D\uDE97", name: "cdName", desc: "cdDesc", view: viewCarDodge }
];

/* ============================================================
   Menu
   ============================================================ */
var GAMES = [
  { icon: "\uD83C\uDFAF", name: "guessName", desc: "guessDesc", view: viewGuess, mp: "gn" },
  { icon: "\u2B55", name: "tttName", desc: "tttDesc", view: viewTTT, mp: "ttt" },
  { icon: "\u270A", name: "rpsName", desc: "rpsDesc", view: viewRPS, mp: "rps" },
  { icon: "\uD83D\uDD2B", name: "rrName", desc: "rrDesc", view: viewRR, mp: "rr" },

  { icon: "\uD83D\uDD24", name: "hangName", desc: "hangDesc", view: viewHangman },
  { icon: "\uD83E\uDDE0", name: "memName", desc: "memDesc", view: viewMemory },
  { icon: "\uD83C\uDFB4", name: "hiloName", desc: "hiloDesc", view: viewHilo },
  { icon: "\uD83C\uDFC3", name: "pongName", desc: "pongDesc", view: viewPong, mp: "pong" },
  { icon: "\uD83E\uDDEE", name: "mathName", desc: "mathDesc", view: viewMath },
  { icon: "\uD83D\uDCA3", name: "minesName", desc: "minesDesc", view: viewMines },
  { icon: "\uD83C\uDDB2", name: "bjName", desc: "bjDesc", view: viewBJ, mp: "bj" },
  { icon: "\uD83C\uDFA1", name: "rltName", desc: "rltDesc", view: viewRoulette },
  { icon: "\u265A", name: "c4Name", desc: "c4Desc", view: viewC4, mp: "c4" },
  { icon: "\u265E", name: "chessName", desc: "chessDesc", view: viewChess, mp: "chess" },
  { icon: "\uD83C\uDFAF", name: "g2048Name", desc: "g2048Desc", view: view2048 },
  { icon: "\u25C9", name: "seqName", desc: "seqDesc", view: viewSequence },
  { icon: "\uD83D\uDC2D", name: "wamName", desc: "wamDesc", view: viewWhack },
  { icon: "\u25A0", name: "loName", desc: "loDesc", view: viewLights },
  { icon: "\u270E", name: "swName", desc: "swDesc", view: viewScramble },
  { icon: "\u2B50", name: "stName", desc: "stDesc", view: viewStars },
  { icon: "\u26BD", name: "lrName", desc: "lrDesc", view: viewRace },
  { icon: "\uD83D\uDED2", name: "shopName", desc: "shopDesc", view: viewShop }
];

function renderMenu() {
  var bar = "============================================================";
  var inRoom = typeof MP !== "undefined" && MP.inRoom && MP.inRoom();
  if (document.body && document.body.classList) {
    document.body.classList.toggle("code-user", bonusUnlocked());
  }
  var html =
    '<div class="term">' +
      '<div class="term-bar">' + bar + "</div>" +
      '<div class="term-title">' + esc(t("siteTitle")) + "</div>" +
      '<div class="term-bar">' + bar + "</div>" +
      '<div class="term-tag">' + esc(t("menuTagline")) + "</div>" +
      '<div class="term-points">' + esc(t("youHave", { n: points() })) + "</div>" +
      '<div class="term-hello">' + esc(t("menuHello")) + "</div>" +
      (typeof mpRoomLine === "function" ? mpRoomLine() : "") +
      '<div class="term-list">';
  var list = menuGames();
  for (var i = 0; i < list.length; i++) {
    html += '<div class="term-item" data-i="' + i + '" role="button" tabindex="0">' +
      '<span class="term-num">' + (i + 1) + ")</span>" +
      '<span class="term-label">' + esc(t(list[i].name)) + "</span>" +
      '<span class="lead" aria-hidden="true"></span>' +
      (inRoom && list[i].mp ? '<span class="term-tag">' + esc(t("mpTag")) + "</span>" : "") +
      "</div>";
  }
  html += typeof mpMenuExtras === "function" ? mpMenuExtras() : "";
  html += "</div>" +
    codeBarHtml() +
    '<div class="term-note">' + esc(t("freeEarners")) + "</div>" +
    '<div class="term-pick">' + esc(t("menuPick")) + '<span class="term-cursor"></span></div>' +
    "</div>";
  app.innerHTML = html;
  var items = app.getElementsByClassName("term-item");
  for (var j = 0; j < items.length; j++) {
    (function (elx) {
      elx.onclick = function () { menuActivate(elx); };
      elx.onkeydown = function (e) {
        e = e || window.event;
        if (e.key === "Enter" || e.key === " ") {
          if (e.preventDefault) e.preventDefault();
          menuActivate(elx);
        }
      };
    })(items[j]);
  }
  var cg = document.getElementById("code-go");
  if (cg) cg.onclick = tryBonusCode;
}

function menuActivate(elx) {
  var admName = elx.getAttribute("data-adm");
  if (admName) { if (typeof admPlayerPanel === "function") admPlayerPanel(admName); return; }
  var mpk = elx.getAttribute("data-mp");
  if (mpk) {
    if (mpk === "c" && typeof mpShowCreate === "function") { mpShowCreate(); return; }
    if (mpk === "j" && typeof mpShowJoin === "function") { mpShowJoin(); return; }
    if (mpk === "r" && typeof renderRoom !== "undefined") { showView(renderRoom); return; }
    return;
  }
  var gi = elx.getAttribute("data-i");
  if (gi === null) return;
  var g = menuGames()[parseInt(gi, 10)];
  if (!g) return;
  if (g.view !== viewShop && typeof admBanLeft === "function" && admBanLeft() > 0) {
    toast(t("admBannedMsg", { t: admFmt(admBanLeft()) }));
    return;
  }
  if (g.mp && typeof MP !== "undefined" && MP.inRoom && MP.inRoom() &&
      typeof mpQueue === "function") {
    mpQueue(g.mp);
    return;
  }
  showView(g.view);
}
/* ============================================================
   Init
   ============================================================ */
function setLang(l) {
  lang = l;
  save.lang = l;
  persist();
  updateHUD();
  if (currentView) currentView();
}

function init() {
  app = document.getElementById("app");
  save = loadSave();
  if (save.lang === "pl" || save.lang === "en") {
    lang = save.lang;
  } else if (typeof navigator !== "undefined" && navigator.language &&
             navigator.language.toLowerCase().indexOf("pl") === 0) {
    lang = "pl";
  }
  document.getElementById("btn-en").onclick = function () { setLang("en"); };
  document.getElementById("btn-pl").onclick = function () { setLang("pl"); };
  document.addEventListener("keydown", function (e) {
    var k = e ? (e.key || "") : "";
    var kc = e ? e.keyCode : 0;
    var hot = (k === "F8" || kc === 119) ||
      (e && e.ctrlKey && e.altKey && (k === "a" || k === "A" || kc === 65));
    if (hot) {
      if (!adminUnlocked()) return;
      if (e && e.preventDefault) e.preventDefault();
      toggleAdminPanel();
    }
  });
  adminEnsureButton();
  updateHUD();
  if (maybeDailyBonus()) {
    updateHUD();
    toast(t("dailyBonus"));
  }
  showView(renderMenu);
}

if (typeof document !== "undefined" && document.getElementById && document.getElementById("app")) {
  init();
}

/* export pure logic for tests (Node etc.) */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    I18N: I18N,
    t: t,
    colorOf: colorOf,
    checkTTT: checkTTT,
    findTTTWin: findTTTWin,
    tttMove: tttMove,
    minimaxTTT: minimaxTTT,
    makeMathQuestion: makeMathQuestion,
    bjValue: bjValue,
    hangAlphabet: hangAlphabet
  };
}

/* ==== peerjs.min.js ==== */
(()=>{function e(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}function t(e){return e&&e.__esModule?e.default:e}class n{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),i=0,o=0;for(;o<n;){let s=Math.min(n,o+this.chunkedMTU),a=e.slice(o,s),c={__peerData:this._dataCount,n:i,data:a,total:r};t.push(c),o=s,i++}return this._dataCount++,t}}}class r{append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return function(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);n.set(e,r),r+=t.byteLength}return n}(e).buffer}constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}}function i(e){return new s(e).unpack()}function o(e){let t=new a,n=t.pack(e);return n instanceof Promise?n.then(()=>t.getBuffer()):t.getBuffer()}class s{unpack(){let e;let t=this.unpack_uint8();if(t<128)return t;if((224^t)<32)return(224^t)-32;if((e=160^t)<=15)return this.unpack_raw(e);if((e=176^t)<=15)return this.unpack_string(e);if((e=144^t)<=15)return this.unpack_array(e);if((e=128^t)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:case 212:case 213:case 214:case 215:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){let e=255&this.dataView[this.index];return this.index++,e}unpack_uint16(){let e=this.read(2),t=(255&e[0])*256+(255&e[1]);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((256*e[0]+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((256*e[0]+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2147483648?e:e-4294967296}unpack_int64(){let e=this.unpack_uint64();return e<0x7fffffffffffffff?e:e-18446744073709552e3}unpack_raw(e){if(this.length<this.index+e)throw Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t,n;let r=this.read(e),i=0,o="";for(;i<e;)(t=r[i])<160?(n=t,i++):(192^t)<32?(n=(31&t)<<6|63&r[i+1],i+=2):(224^t)<16?(n=(15&t)<<12|(63&r[i+1])<<6|63&r[i+2],i+=3):(n=(7&t)<<18|(63&r[i+1])<<12|(63&r[i+2])<<6|63&r[i+3],i+=4),o+=String.fromCodePoint(n);return this.index+=e,o}unpack_array(e){let t=Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++)t[this.unpack()]=this.unpack();return t}unpack_float(){let e=this.unpack_uint32();return(0==e>>31?1:-1)*(8388607&e|8388608)*2**((e>>23&255)-127-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=(e>>20&2047)-1023;return(0==e>>31?1:-1)*((1048575&e|1048576)*2**(n-20)+t*2**(n-52))}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw Error("BinaryPackFailure: read index out of range")}constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}}class a{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if("string"==typeof e)this.pack_string(e);else if("number"==typeof e)Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if("boolean"==typeof e)!0===e?this._bufferBuilder.append(195):!1===e&&this._bufferBuilder.append(194);else if(void 0===e)this._bufferBuilder.append(192);else if("object"==typeof e){if(null===e)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let t=this.pack_array(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e)this.pack_bin(new Uint8Array(e.buffer,e.byteOffset,e.byteLength));else if(e instanceof Date)this.pack_string(e.toString());else if(e instanceof Blob)return e.arrayBuffer().then(e=>{this.pack_bin(new Uint8Array(e)),this._bufferBuilder.flush()});else if(t==Object||t.toString().startsWith("class")){let t=this.pack_object(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else throw Error(`Type "${t.toString()}" not yet supported`)}}else throw Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw Error("Invalid length");let n=r=>{if(r<t){let t=this.pack(e[r]);return t instanceof Promise?t.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(255&e);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-0x8000000000000000&&e<=0x7fffffffffffffff)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=Math.floor((e/2**n-1)*4503599627370496),i=t<<31|n+1023<<20|r/4294967296&1048575;this._bufferBuilder.append(203),this.pack_int32(i),this.pack_int32(r%4294967296)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw Error("Invalid length");let r=n=>{if(n<t.length){let i=t[n];if(e.hasOwnProperty(i)){this.pack(i);let t=this.pack(e[i]);if(t instanceof Promise)return t.then(()=>r(n+1))}return r(n+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(255&e)}pack_uint32(e){let t=4294967295&e;this._bufferBuilder.append((4278190080&t)>>>24),this._bufferBuilder.append((16711680&t)>>>16),this._bufferBuilder.append((65280&t)>>>8),this._bufferBuilder.append(255&t)}pack_uint64(e){let t=e/4294967296,n=e%4294967296;this._bufferBuilder.append((4278190080&t)>>>24),this._bufferBuilder.append((16711680&t)>>>16),this._bufferBuilder.append((65280&t)>>>8),this._bufferBuilder.append(255&t),this._bufferBuilder.append((4278190080&n)>>>24),this._bufferBuilder.append((16711680&n)>>>16),this._bufferBuilder.append((65280&n)>>>8),this._bufferBuilder.append(255&n)}pack_int8(e){this._bufferBuilder.append(255&e)}pack_int16(e){this._bufferBuilder.append((65280&e)>>8),this._bufferBuilder.append(255&e)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((16711680&e)>>>16),this._bufferBuilder.append((65280&e)>>>8),this._bufferBuilder.append(255&e)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%4294967296;this._bufferBuilder.append((4278190080&t)>>>24),this._bufferBuilder.append((16711680&t)>>>16),this._bufferBuilder.append((65280&t)>>>8),this._bufferBuilder.append(255&t),this._bufferBuilder.append((4278190080&n)>>>24),this._bufferBuilder.append((16711680&n)>>>16),this._bufferBuilder.append((65280&n)>>>8),this._bufferBuilder.append(255&n)}constructor(){this._bufferBuilder=new r,this._textEncoder=new TextEncoder}}let c=!0,l=!0;function p(e,t,n){let r=e.match(t);return r&&r.length>=n&&parseInt(r[n],10)}function d(e,t,n){if(!e.RTCPeerConnection)return;let r=e.RTCPeerConnection.prototype,i=r.addEventListener;r.addEventListener=function(e,r){if(e!==t)return i.apply(this,arguments);let o=e=>{let t=n(e);t&&(r.handleEvent?r.handleEvent(t):r(t))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(r,o),i.apply(this,[e,o])};let o=r.removeEventListener;r.removeEventListener=function(e,n){if(e!==t||!this._eventMap||!this._eventMap[t]||!this._eventMap[t].has(n))return o.apply(this,arguments);let r=this._eventMap[t].get(n);return this._eventMap[t].delete(n),0===this._eventMap[t].size&&delete this._eventMap[t],0===Object.keys(this._eventMap).length&&delete this._eventMap,o.apply(this,[e,r])},Object.defineProperty(r,"on"+t,{get(){return this["_on"+t]},set(e){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),e&&this.addEventListener(t,this["_on"+t]=e)},enumerable:!0,configurable:!0})}function h(e){return"boolean"!=typeof e?Error("Argument type: "+typeof e+". Please use a boolean."):(c=e,e?"adapter.js logging disabled":"adapter.js logging enabled")}function u(e){return"boolean"!=typeof e?Error("Argument type: "+typeof e+". Please use a boolean."):(l=!e,"adapter.js deprecation warnings "+(e?"disabled":"enabled"))}function f(){"object"!=typeof window||c||"undefined"==typeof console||"function"!=typeof console.log||console.log.apply(console,arguments)}function m(e,t){l&&console.warn(e+" is deprecated, please use "+t+" instead.")}function g(e){return"[object Object]"===Object.prototype.toString.call(e)}function y(e,t,n){let r=n?"outbound-rtp":"inbound-rtp",i=new Map;if(null===t)return i;let o=[];return e.forEach(e=>{"track"===e.type&&e.trackIdentifier===t.id&&o.push(e)}),o.forEach(t=>{e.forEach(n=>{n.type===r&&n.trackId===t.id&&function e(t,n,r){!n||r.has(n.id)||(r.set(n.id,n),Object.keys(n).forEach(i=>{i.endsWith("Id")?e(t,t.get(n[i]),r):i.endsWith("Ids")&&n[i].forEach(n=>{e(t,t.get(n),r)})}))}(e,n,i)})}),i}var _,C,b,v,k,T,S,R,P,w,E,D,x,I,M,O,j={};function L(e,t){let n=e&&e.navigator;if(!n.mediaDevices)return;let r=function(e){if("object"!=typeof e||e.mandatory||e.optional)return e;let t={};return Object.keys(e).forEach(n=>{if("require"===n||"advanced"===n||"mediaSource"===n)return;let r="object"==typeof e[n]?e[n]:{ideal:e[n]};void 0!==r.exact&&"number"==typeof r.exact&&(r.min=r.max=r.exact);let i=function(e,t){return e?e+t.charAt(0).toUpperCase()+t.slice(1):"deviceId"===t?"sourceId":t};if(void 0!==r.ideal){t.optional=t.optional||[];let e={};"number"==typeof r.ideal?(e[i("min",n)]=r.ideal,t.optional.push(e),(e={})[i("max",n)]=r.ideal):e[i("",n)]=r.ideal,t.optional.push(e)}void 0!==r.exact&&"number"!=typeof r.exact?(t.mandatory=t.mandatory||{},t.mandatory[i("",n)]=r.exact):["min","max"].forEach(e=>{void 0!==r[e]&&(t.mandatory=t.mandatory||{},t.mandatory[i(e,n)]=r[e])})}),e.advanced&&(t.optional=(t.optional||[]).concat(e.advanced)),t},i=function(e,i){if(t.version>=61)return i(e);if((e=JSON.parse(JSON.stringify(e)))&&"object"==typeof e.audio){let t=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])};t((e=JSON.parse(JSON.stringify(e))).audio,"autoGainControl","googAutoGainControl"),t(e.audio,"noiseSuppression","googNoiseSuppression"),e.audio=r(e.audio)}if(e&&"object"==typeof e.video){let o=e.video.facingMode;o=o&&("object"==typeof o?o:{ideal:o});let s=t.version<66;if(o&&("user"===o.exact||"environment"===o.exact||"user"===o.ideal||"environment"===o.ideal)&&!(n.mediaDevices.getSupportedConstraints&&n.mediaDevices.getSupportedConstraints().facingMode&&!s)){let t;if(delete e.video.facingMode,"environment"===o.exact||"environment"===o.ideal?t=["back","rear"]:("user"===o.exact||"user"===o.ideal)&&(t=["front"]),t)return n.mediaDevices.enumerateDevices().then(n=>{let s=(n=n.filter(e=>"videoinput"===e.kind)).find(e=>t.some(t=>e.label.toLowerCase().includes(t)));return!s&&n.length&&t.includes("back")&&(s=n[n.length-1]),s&&(e.video.deviceId=o.exact?{exact:s.deviceId}:{ideal:s.deviceId}),e.video=r(e.video),f("chrome: "+JSON.stringify(e)),i(e)})}e.video=r(e.video)}return f("chrome: "+JSON.stringify(e)),i(e)},o=function(e){return t.version>=64?e:{name:({PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"})[e.name]||e.name,message:e.message,constraint:e.constraint||e.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}};if(n.getUserMedia=(function(e,t,r){i(e,e=>{n.webkitGetUserMedia(e,t,e=>{r&&r(o(e))})})}).bind(n),n.mediaDevices.getUserMedia){let e=n.mediaDevices.getUserMedia.bind(n.mediaDevices);n.mediaDevices.getUserMedia=function(t){return i(t,t=>e(t).then(e=>{if(t.audio&&!e.getAudioTracks().length||t.video&&!e.getVideoTracks().length)throw e.getTracks().forEach(e=>{e.stop()}),new DOMException("","NotFoundError");return e},e=>Promise.reject(o(e))))}}}function A(e){e.MediaStream=e.MediaStream||e.webkitMediaStream}function B(e){if("object"!=typeof e||!e.RTCPeerConnection||"ontrack"in e.RTCPeerConnection.prototype)d(e,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e));else{Object.defineProperty(e.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(e){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=e)},enumerable:!0,configurable:!0});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=t=>{t.stream.addEventListener("addtrack",n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.track.id):{track:n.track};let i=new Event("track");i.track=n.track,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)}),t.stream.getTracks().forEach(n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.id):{track:n};let i=new Event("track");i.track=n,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}}function F(e){if("object"==typeof e&&e.RTCPeerConnection&&!("getSenders"in e.RTCPeerConnection.prototype)&&"createDTMFSender"in e.RTCPeerConnection.prototype){let t=function(e,t){return{track:t,get dtmf(){return void 0===this._dtmf&&("audio"===t.kind?this._dtmf=e.createDTMFSender(t):this._dtmf=null),this._dtmf},_pc:e}};if(!e.RTCPeerConnection.prototype.getSenders){e.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let n=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,r){let i=n.apply(this,arguments);return i||(i=t(this,e),this._senders.push(i)),i};let r=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){r.apply(this,arguments);let t=this._senders.indexOf(e);-1!==t&&this._senders.splice(t,1)}}let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._senders=this._senders||[],n.apply(this,[e]),e.getTracks().forEach(e=>{this._senders.push(t(this,e))})};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._senders=this._senders||[],r.apply(this,[e]),e.getTracks().forEach(e=>{let t=this._senders.find(t=>t.track===e);t&&this._senders.splice(this._senders.indexOf(t),1)})}}else if("object"==typeof e&&e.RTCPeerConnection&&"getSenders"in e.RTCPeerConnection.prototype&&"createDTMFSender"in e.RTCPeerConnection.prototype&&e.RTCRtpSender&&!("dtmf"in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e},Object.defineProperty(e.RTCRtpSender.prototype,"dtmf",{get(){return void 0===this._dtmf&&("audio"===this.track.kind?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function U(e){if(!("object"==typeof e&&e.RTCPeerConnection&&e.RTCRtpSender&&e.RTCRtpReceiver))return;if(!("getStats"in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>y(t,e.track,!0))}}if(!("getStats"in e.RTCRtpReceiver.prototype)){let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),d(e,"track",e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>y(t,e.track,!1))}}if(!("getStats"in e.RTCRtpSender.prototype&&"getStats"in e.RTCRtpReceiver.prototype))return;let t=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof e.MediaStreamTrack){let e,t,n;let r=arguments[0];return(this.getSenders().forEach(t=>{t.track===r&&(e?n=!0:e=t)}),this.getReceivers().forEach(e=>(e.track===r&&(t?n=!0:t=e),e.track===r)),n||e&&t)?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):e?e.getStats():t?t.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function z(e){e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(e=>this._shimmedLocalStreams[e][0])};let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,n){if(!n)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let r=t.apply(this,arguments);return this._shimmedLocalStreams[n.id]?-1===this._shimmedLocalStreams[n.id].indexOf(r)&&this._shimmedLocalStreams[n.id].push(r):this._shimmedLocalStreams[n.id]=[n,r],r};let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._shimmedLocalStreams=this._shimmedLocalStreams||{},e.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException("Track already exists.","InvalidAccessError")});let t=this.getSenders();n.apply(this,arguments);let r=this.getSenders().filter(e=>-1===t.indexOf(e));this._shimmedLocalStreams[e.id]=[e].concat(r)};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[e.id],r.apply(this,arguments)};let i=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},e&&Object.keys(this._shimmedLocalStreams).forEach(t=>{let n=this._shimmedLocalStreams[t].indexOf(e);-1!==n&&this._shimmedLocalStreams[t].splice(n,1),1===this._shimmedLocalStreams[t].length&&delete this._shimmedLocalStreams[t]}),i.apply(this,arguments)}}function N(e,t){if(!e.RTCPeerConnection)return;if(e.RTCPeerConnection.prototype.addTrack&&t.version>=65)return z(e);let n=e.RTCPeerConnection.prototype.getLocalStreams;e.RTCPeerConnection.prototype.getLocalStreams=function(){let e=n.apply(this);return this._reverseStreams=this._reverseStreams||{},e.map(e=>this._reverseStreams[e.id])};let r=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(t){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},t.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[t.id]){let n=new e.MediaStream(t.getTracks());this._streams[t.id]=n,this._reverseStreams[n.id]=t,t=n}r.apply(this,[t])};let i=e.RTCPeerConnection.prototype.removeStream;function o(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(RegExp(i.id,"g"),r.id)}),new RTCSessionDescription({type:t.type,sdp:n})}e.RTCPeerConnection.prototype.removeStream=function(e){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[e.id]||e]),delete this._reverseStreams[this._streams[e.id]?this._streams[e.id].id:e.id],delete this._streams[e.id]},e.RTCPeerConnection.prototype.addTrack=function(t,n){if("closed"===this.signalingState)throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let r=[].slice.call(arguments,1);if(1!==r.length||!r[0].getTracks().find(e=>e===t))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(e=>e.track===t))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let i=this._streams[n.id];if(i)i.addTrack(t),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let r=new e.MediaStream([t]);this._streams[n.id]=r,this._reverseStreams[r.id]=n,this.addStream(r)}return this.getSenders().find(e=>e.track===t)},["createOffer","createAnswer"].forEach(function(t){let n=e.RTCPeerConnection.prototype[t];e.RTCPeerConnection.prototype[t]=({[t](){let e=arguments,t=arguments.length&&"function"==typeof arguments[0];return t?n.apply(this,[t=>{let n=o(this,t);e[0].apply(null,[n])},t=>{e[1]&&e[1].apply(null,t)},arguments[2]]):n.apply(this,arguments).then(e=>o(this,e))}})[t]});let s=e.RTCPeerConnection.prototype.setLocalDescription;e.RTCPeerConnection.prototype.setLocalDescription=function(){var e,t;let n;return arguments.length&&arguments[0].type&&(arguments[0]=(e=this,t=arguments[0],n=t.sdp,Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(RegExp(r.id,"g"),i.id)}),new RTCSessionDescription({type:t.type,sdp:n}))),s.apply(this,arguments)};let a=Object.getOwnPropertyDescriptor(e.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(e.RTCPeerConnection.prototype,"localDescription",{get(){let e=a.get.apply(this);return""===e.type?e:o(this,e)}}),e.RTCPeerConnection.prototype.removeTrack=function(e){let t;if("closed"===this.signalingState)throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!e._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(e._pc!==this)throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{},Object.keys(this._streams).forEach(n=>{this._streams[n].getTracks().find(t=>e.track===t)&&(t=this._streams[n])}),t&&(1===t.getTracks().length?this.removeStream(this._reverseStreams[t.id]):t.removeTrack(e.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $(e,t){!e.RTCPeerConnection&&e.webkitRTCPeerConnection&&(e.RTCPeerConnection=e.webkitRTCPeerConnection),e.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=e.RTCPeerConnection.prototype[t];e.RTCPeerConnection.prototype[t]=({[t](){return arguments[0]=new("addIceCandidate"===t?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}})[t]})}function J(e,t){d(e,"negotiationneeded",e=>{let n=e.target;if(!(t.version<72)&&(!n.getConfiguration||"plan-b"!==n.getConfiguration().sdpSemantics)||"stable"===n.signalingState)return e})}e(j,"shimMediaStream",()=>A),e(j,"shimOnTrack",()=>B),e(j,"shimGetSendersWithDtmf",()=>F),e(j,"shimSenderReceiverGetStats",()=>U),e(j,"shimAddTrackRemoveTrackWithNative",()=>z),e(j,"shimAddTrackRemoveTrack",()=>N),e(j,"shimPeerConnection",()=>$),e(j,"fixNegotiationNeeded",()=>J),e(j,"shimGetUserMedia",()=>L);var V={};function G(e,t){let n=e&&e.navigator,r=e&&e.MediaStreamTrack;if(n.getUserMedia=function(e,t,r){m("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),n.mediaDevices.getUserMedia(e).then(t,r)},!(t.version>55&&"autoGainControl"in n.mediaDevices.getSupportedConstraints())){let e=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])},t=n.mediaDevices.getUserMedia.bind(n.mediaDevices);if(n.mediaDevices.getUserMedia=function(n){return"object"==typeof n&&"object"==typeof n.audio&&(e((n=JSON.parse(JSON.stringify(n))).audio,"autoGainControl","mozAutoGainControl"),e(n.audio,"noiseSuppression","mozNoiseSuppression")),t(n)},r&&r.prototype.getSettings){let t=r.prototype.getSettings;r.prototype.getSettings=function(){let n=t.apply(this,arguments);return e(n,"mozAutoGainControl","autoGainControl"),e(n,"mozNoiseSuppression","noiseSuppression"),n}}if(r&&r.prototype.applyConstraints){let t=r.prototype.applyConstraints;r.prototype.applyConstraints=function(n){return"audio"===this.kind&&"object"==typeof n&&(e(n=JSON.parse(JSON.stringify(n)),"autoGainControl","mozAutoGainControl"),e(n,"noiseSuppression","mozNoiseSuppression")),t.apply(this,[n])}}}}function W(e,t){e.navigator.mediaDevices&&"getDisplayMedia"in e.navigator.mediaDevices||!e.navigator.mediaDevices||(e.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let e=new DOMException("getDisplayMedia without video constraints is undefined");return e.name="NotFoundError",e.code=8,Promise.reject(e)}return!0===n.video?n.video={mediaSource:t}:n.video.mediaSource=t,e.navigator.mediaDevices.getUserMedia(n)})}function H(e){"object"==typeof e&&e.RTCTrackEvent&&"receiver"in e.RTCTrackEvent.prototype&&!("transceiver"in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Y(e,t){if("object"!=typeof e||!(e.RTCPeerConnection||e.mozRTCPeerConnection))return;!e.RTCPeerConnection&&e.mozRTCPeerConnection&&(e.RTCPeerConnection=e.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=e.RTCPeerConnection.prototype[t];e.RTCPeerConnection.prototype[t]=({[t](){return arguments[0]=new("addIceCandidate"===t?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}})[t]});let n={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},r=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){let[e,i,o]=arguments;return r.apply(this,[e||null]).then(e=>{if(t.version<53&&!i)try{e.forEach(e=>{e.type=n[e.type]||e.type})}catch(t){if("TypeError"!==t.name)throw t;e.forEach((t,r)=>{e.set(r,Object.assign({},t,{type:n[t.type]||t.type}))})}return e}).then(i,o)}}function K(e){if(!("object"==typeof e&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&"getStats"in e.RTCRtpSender.prototype)return;let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function X(e){if(!("object"==typeof e&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&"getStats"in e.RTCRtpReceiver.prototype)return;let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),d(e,"track",e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function q(e){!e.RTCPeerConnection||"removeStream"in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){m("removeStream","removeTrack"),this.getSenders().forEach(t=>{t.track&&e.getTracks().includes(t.track)&&this.removeTrack(t)})})}function Q(e){e.DataChannel&&!e.RTCDataChannel&&(e.RTCDataChannel=e.DataChannel)}function Z(e){if(!("object"==typeof e&&e.RTCPeerConnection))return;let t=e.RTCPeerConnection.prototype.addTransceiver;t&&(e.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let e=arguments[1]&&arguments[1].sendEncodings;void 0===e&&(e=[]);let n=(e=[...e]).length>0;n&&e.forEach(e=>{if("rid"in e&&!/^[a-z0-9]{0,16}$/i.test(e.rid))throw TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in e&&!(parseFloat(e.scaleResolutionDownBy)>=1))throw RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in e&&!(parseFloat(e.maxFramerate)>=0))throw RangeError("max_framerate must be >= 0.0")});let r=t.apply(this,arguments);if(n){let{sender:t}=r,n=t.getParameters();"encodings"in n&&(1!==n.encodings.length||0!==Object.keys(n.encodings[0]).length)||(n.encodings=e,t.sendEncodings=e,this.setParametersPromises.push(t.setParameters(n).then(()=>{delete t.sendEncodings}).catch(()=>{delete t.sendEncodings})))}return r})}function ee(e){if(!("object"==typeof e&&e.RTCRtpSender))return;let t=e.RTCRtpSender.prototype.getParameters;t&&(e.RTCRtpSender.prototype.getParameters=function(){let e=t.apply(this,arguments);return"encodings"in e||(e.encodings=[].concat(this.sendEncodings||[{}])),e})}function et(e){if(!("object"==typeof e&&e.RTCPeerConnection))return;let t=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function en(e){if(!("object"==typeof e&&e.RTCPeerConnection))return;let t=e.RTCPeerConnection.prototype.createAnswer;e.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}e(V,"shimOnTrack",()=>H),e(V,"shimPeerConnection",()=>Y),e(V,"shimSenderGetStats",()=>K),e(V,"shimReceiverGetStats",()=>X),e(V,"shimRemoveStream",()=>q),e(V,"shimRTCDataChannel",()=>Q),e(V,"shimAddTransceiver",()=>Z),e(V,"shimGetParameters",()=>ee),e(V,"shimCreateOffer",()=>et),e(V,"shimCreateAnswer",()=>en),e(V,"shimGetUserMedia",()=>G),e(V,"shimGetDisplayMedia",()=>W);var er={};function ei(e){if("object"==typeof e&&e.RTCPeerConnection){if("getLocalStreams"in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in e.RTCPeerConnection.prototype)){let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addStream=function(e){this._localStreams||(this._localStreams=[]),this._localStreams.includes(e)||this._localStreams.push(e),e.getAudioTracks().forEach(n=>t.call(this,n,e)),e.getVideoTracks().forEach(n=>t.call(this,n,e))},e.RTCPeerConnection.prototype.addTrack=function(e,...n){return n&&n.forEach(e=>{this._localStreams?this._localStreams.includes(e)||this._localStreams.push(e):this._localStreams=[e]}),t.apply(this,arguments)}}"removeStream"in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);let t=this._localStreams.indexOf(e);if(-1===t)return;this._localStreams.splice(t,1);let n=e.getTracks();this.getSenders().forEach(e=>{n.includes(e.track)&&this.removeTrack(e)})})}}function eo(e){if("object"==typeof e&&e.RTCPeerConnection&&("getRemoteStreams"in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in e.RTCPeerConnection.prototype))){Object.defineProperty(e.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=e=>{e.streams.forEach(e=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(e))return;this._remoteStreams.push(e);let t=new Event("addstream");t.stream=e,this.dispatchEvent(t)})})}});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){let e=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(t){t.streams.forEach(t=>{if(e._remoteStreams||(e._remoteStreams=[]),e._remoteStreams.indexOf(t)>=0)return;e._remoteStreams.push(t);let n=new Event("addstream");n.stream=t,e.dispatchEvent(n)})}),t.apply(e,arguments)}}}function es(e){if("object"!=typeof e||!e.RTCPeerConnection)return;let t=e.RTCPeerConnection.prototype,n=t.createOffer,r=t.createAnswer,i=t.setLocalDescription,o=t.setRemoteDescription,s=t.addIceCandidate;t.createOffer=function(e,t){let r=arguments.length>=2?arguments[2]:arguments[0],i=n.apply(this,[r]);return t?(i.then(e,t),Promise.resolve()):i},t.createAnswer=function(e,t){let n=arguments.length>=2?arguments[2]:arguments[0],i=r.apply(this,[n]);return t?(i.then(e,t),Promise.resolve()):i};let a=function(e,t,n){let r=i.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r};t.setLocalDescription=a,a=function(e,t,n){let r=o.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.setRemoteDescription=a,a=function(e,t,n){let r=s.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.addIceCandidate=a}function ea(e){let t=e&&e.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=e=>n(ec(e))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(e,n,r){t.mediaDevices.getUserMedia(e).then(n,r)}).bind(t))}function ec(e){return e&&void 0!==e.video?Object.assign({},e,{video:function e(t){return g(t)?Object.keys(t).reduce(function(n,r){let i=g(t[r]),o=i?e(t[r]):t[r],s=i&&!Object.keys(o).length;return void 0===o||s?n:Object.assign(n,{[r]:o})},{}):t}(e.video)}):e}function el(e){if(!e.RTCPeerConnection)return;let t=e.RTCPeerConnection;e.RTCPeerConnection=function(e,n){if(e&&e.iceServers){let t=[];for(let n=0;n<e.iceServers.length;n++){let r=e.iceServers[n];void 0===r.urls&&r.url?(m("RTCIceServer.url","RTCIceServer.urls"),(r=JSON.parse(JSON.stringify(r))).urls=r.url,delete r.url,t.push(r)):t.push(e.iceServers[n])}e.iceServers=t}return new t(e,n)},e.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(e.RTCPeerConnection,"generateCertificate",{get:()=>t.generateCertificate})}function ep(e){"object"==typeof e&&e.RTCTrackEvent&&"receiver"in e.RTCTrackEvent.prototype&&!("transceiver"in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ed(e){let t=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(e){if(e){void 0!==e.offerToReceiveAudio&&(e.offerToReceiveAudio=!!e.offerToReceiveAudio);let t=this.getTransceivers().find(e=>"audio"===e.receiver.track.kind);!1===e.offerToReceiveAudio&&t?"sendrecv"===t.direction?t.setDirection?t.setDirection("sendonly"):t.direction="sendonly":"recvonly"===t.direction&&(t.setDirection?t.setDirection("inactive"):t.direction="inactive"):!0!==e.offerToReceiveAudio||t||this.addTransceiver("audio",{direction:"recvonly"}),void 0!==e.offerToReceiveVideo&&(e.offerToReceiveVideo=!!e.offerToReceiveVideo);let n=this.getTransceivers().find(e=>"video"===e.receiver.track.kind);!1===e.offerToReceiveVideo&&n?"sendrecv"===n.direction?n.setDirection?n.setDirection("sendonly"):n.direction="sendonly":"recvonly"===n.direction&&(n.setDirection?n.setDirection("inactive"):n.direction="inactive"):!0!==e.offerToReceiveVideo||n||this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function eh(e){"object"!=typeof e||e.AudioContext||(e.AudioContext=e.webkitAudioContext)}e(er,"shimLocalStreamsAPI",()=>ei),e(er,"shimRemoteStreamsAPI",()=>eo),e(er,"shimCallbacksAPI",()=>es),e(er,"shimGetUserMedia",()=>ea),e(er,"shimConstraints",()=>ec),e(er,"shimRTCIceServerUrls",()=>el),e(er,"shimTrackEventTransceiver",()=>ep),e(er,"shimCreateOfferLegacy",()=>ed),e(er,"shimAudioContext",()=>eh);var eu={};e(eu,"shimRTCIceCandidate",()=>eg),e(eu,"shimRTCIceCandidateRelayProtocol",()=>ey),e(eu,"shimMaxMessageSize",()=>e_),e(eu,"shimSendThrowTypeError",()=>eC),e(eu,"shimConnectionState",()=>eb),e(eu,"removeExtmapAllowMixed",()=>ev),e(eu,"shimAddIceCandidateNullOrEmpty",()=>ek),e(eu,"shimParameterlessSetLocalDescription",()=>eT);var ef={};let em={};function eg(e){if(!e.RTCIceCandidate||e.RTCIceCandidate&&"foundation"in e.RTCIceCandidate.prototype)return;let n=e.RTCIceCandidate;e.RTCIceCandidate=function(e){if("object"==typeof e&&e.candidate&&0===e.candidate.indexOf("a=")&&((e=JSON.parse(JSON.stringify(e))).candidate=e.candidate.substring(2)),e.candidate&&e.candidate.length){let r=new n(e),i=t(ef).parseCandidate(e.candidate);for(let e in i)e in r||Object.defineProperty(r,e,{value:i[e]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new n(e)},e.RTCIceCandidate.prototype=n.prototype,d(e,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new e.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ey(e){!e.RTCIceCandidate||e.RTCIceCandidate&&"relayProtocol"in e.RTCIceCandidate.prototype||d(e,"icecandidate",e=>{if(e.candidate){let n=t(ef).parseCandidate(e.candidate.candidate);"relay"===n.type&&(e.candidate.relayProtocol=({0:"tls",1:"tcp",2:"udp"})[n.priority>>24])}return e})}function e_(e,n){if(!e.RTCPeerConnection)return;"sctp"in e.RTCPeerConnection.prototype||Object.defineProperty(e.RTCPeerConnection.prototype,"sctp",{get(){return void 0===this._sctp?null:this._sctp}});let r=function(e){if(!e||!e.sdp)return!1;let n=t(ef).splitSections(e.sdp);return n.shift(),n.some(e=>{let n=t(ef).parseMLine(e);return n&&"application"===n.kind&&-1!==n.protocol.indexOf("SCTP")})},i=function(e){let t=e.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(null===t||t.length<2)return -1;let n=parseInt(t[1],10);return n!=n?-1:n},o=function(e){let t=65536;return"firefox"===n.browser&&(t=n.version<57?-1===e?16384:2147483637:n.version<60?57===n.version?65535:65536:2147483637),t},s=function(e,r){let i=65536;"firefox"===n.browser&&57===n.version&&(i=65535);let o=t(ef).matchPrefix(e.sdp,"a=max-message-size:");return o.length>0?i=parseInt(o[0].substring(19),10):"firefox"===n.browser&&-1!==r&&(i=2147483637),i},a=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,"chrome"===n.browser&&n.version>=76){let{sdpSemantics:e}=this.getConfiguration();"plan-b"===e&&Object.defineProperty(this,"sctp",{get(){return void 0===this._sctp?null:this._sctp},enumerable:!0,configurable:!0})}if(r(arguments[0])){let e;let t=i(arguments[0]),n=o(t),r=s(arguments[0],t);e=0===n&&0===r?Number.POSITIVE_INFINITY:0===n||0===r?Math.max(n,r):Math.min(n,r);let a={};Object.defineProperty(a,"maxMessageSize",{get:()=>e}),this._sctp=a}return a.apply(this,arguments)}}function eC(e){if(!(e.RTCPeerConnection&&"createDataChannel"in e.RTCPeerConnection.prototype))return;function t(e,t){let n=e.send;e.send=function(){let r=arguments[0],i=r.length||r.size||r.byteLength;if("open"===e.readyState&&t.sctp&&i>t.sctp.maxMessageSize)throw TypeError("Message too large (can send a maximum of "+t.sctp.maxMessageSize+" bytes)");return n.apply(e,arguments)}}let n=e.RTCPeerConnection.prototype.createDataChannel;e.RTCPeerConnection.prototype.createDataChannel=function(){let e=n.apply(this,arguments);return t(e,this),e},d(e,"datachannel",e=>(t(e.channel,e.target),e))}function eb(e){if(!e.RTCPeerConnection||"connectionState"in e.RTCPeerConnection.prototype)return;let t=e.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return({completed:"connected",checking:"connecting"})[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=e=>{let t=e.target;if(t._lastConnectionState!==t.connectionState){t._lastConnectionState=t.connectionState;let n=new Event("connectionstatechange",e);t.dispatchEvent(n)}return e},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function ev(e,t){if(!e.RTCPeerConnection||"chrome"===t.browser&&t.version>=71||"safari"===t.browser&&t.version>=605)return;let n=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(t){if(t&&t.sdp&&-1!==t.sdp.indexOf("\na=extmap-allow-mixed")){let n=t.sdp.split("\n").filter(e=>"a=extmap-allow-mixed"!==e.trim()).join("\n");e.RTCSessionDescription&&t instanceof e.RTCSessionDescription?arguments[0]=new e.RTCSessionDescription({type:t.type,sdp:n}):t.sdp=n}return n.apply(this,arguments)}}function ek(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.addIceCandidate;n&&0!==n.length&&(e.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?("chrome"===t.browser&&t.version<78||"firefox"===t.browser&&t.version<68||"safari"===t.browser)&&arguments[0]&&""===arguments[0].candidate?Promise.resolve():n.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function eT(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.setLocalDescription;n&&0!==n.length&&(e.RTCPeerConnection.prototype.setLocalDescription=function(){let e=arguments[0]||{};if("object"!=typeof e||e.type&&e.sdp)return n.apply(this,arguments);if(!(e={type:e.type,sdp:e.sdp}).type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":e.type="offer";break;default:e.type="answer"}return e.sdp||"offer"!==e.type&&"answer"!==e.type?n.apply(this,[e]):("offer"===e.type?this.createOffer:this.createAnswer).apply(this).then(e=>n.apply(this,[e]))})}em.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},em.localCName=em.generateIdentifier(),em.splitLines=function(e){return e.trim().split("\n").map(e=>e.trim())},em.splitSections=function(e){return e.split("\nm=").map((e,t)=>(t>0?"m="+e:e).trim()+"\r\n")},em.getDescription=function(e){let t=em.splitSections(e);return t&&t[0]},em.getMediaSections=function(e){let t=em.splitSections(e);return t.shift(),t},em.matchPrefix=function(e,t){return em.splitLines(e).filter(e=>0===e.indexOf(t))},em.parseCandidate=function(e){let t;let n={foundation:(t=0===e.indexOf("a=candidate:")?e.substring(12).split(" "):e.substring(10).split(" "))[0],component:{1:"rtp",2:"rtcp"}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let e=8;e<t.length;e+=2)switch(t[e]){case"raddr":n.relatedAddress=t[e+1];break;case"rport":n.relatedPort=parseInt(t[e+1],10);break;case"tcptype":n.tcpType=t[e+1];break;case"ufrag":n.ufrag=t[e+1],n.usernameFragment=t[e+1];break;default:void 0===n[t[e]]&&(n[t[e]]=t[e+1])}return n},em.writeCandidate=function(e){let t=[];t.push(e.foundation);let n=e.component;"rtp"===n?t.push(1):"rtcp"===n?t.push(2):t.push(n),t.push(e.protocol.toUpperCase()),t.push(e.priority),t.push(e.address||e.ip),t.push(e.port);let r=e.type;return t.push("typ"),t.push(r),"host"!==r&&e.relatedAddress&&e.relatedPort&&(t.push("raddr"),t.push(e.relatedAddress),t.push("rport"),t.push(e.relatedPort)),e.tcpType&&"tcp"===e.protocol.toLowerCase()&&(t.push("tcptype"),t.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(t.push("ufrag"),t.push(e.usernameFragment||e.ufrag)),"candidate:"+t.join(" ")},em.parseIceOptions=function(e){return e.substring(14).split(" ")},em.parseRtpMap=function(e){let t=e.substring(9).split(" "),n={payloadType:parseInt(t.shift(),10)};return t=t[0].split("/"),n.name=t[0],n.clockRate=parseInt(t[1],10),n.channels=3===t.length?parseInt(t[2],10):1,n.numChannels=n.channels,n},em.writeRtpMap=function(e){let t=e.payloadType;void 0!==e.preferredPayloadType&&(t=e.preferredPayloadType);let n=e.channels||e.numChannels||1;return"a=rtpmap:"+t+" "+e.name+"/"+e.clockRate+(1!==n?"/"+n:"")+"\r\n"},em.parseExtmap=function(e){let t=e.substring(9).split(" ");return{id:parseInt(t[0],10),direction:t[0].indexOf("/")>0?t[0].split("/")[1]:"sendrecv",uri:t[1],attributes:t.slice(2).join(" ")}},em.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&"sendrecv"!==e.direction?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+"\r\n"},em.parseFmtp=function(e){let t;let n={},r=e.substring(e.indexOf(" ")+1).split(";");for(let e=0;e<r.length;e++)n[(t=r[e].trim().split("="))[0].trim()]=t[1];return n},em.writeFmtp=function(e){let t="",n=e.payloadType;if(void 0!==e.preferredPayloadType&&(n=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){let r=[];Object.keys(e.parameters).forEach(t=>{void 0!==e.parameters[t]?r.push(t+"="+e.parameters[t]):r.push(t)}),t+="a=fmtp:"+n+" "+r.join(";")+"\r\n"}return t},em.parseRtcpFb=function(e){let t=e.substring(e.indexOf(" ")+1).split(" ");return{type:t.shift(),parameter:t.join(" ")}},em.writeRtcpFb=function(e){let t="",n=e.payloadType;return void 0!==e.preferredPayloadType&&(n=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(e=>{t+="a=rtcp-fb:"+n+" "+e.type+(e.parameter&&e.parameter.length?" "+e.parameter:"")+"\r\n"}),t},em.parseSsrcMedia=function(e){let t=e.indexOf(" "),n={ssrc:parseInt(e.substring(7,t),10)},r=e.indexOf(":",t);return r>-1?(n.attribute=e.substring(t+1,r),n.value=e.substring(r+1)):n.attribute=e.substring(t+1),n},em.parseSsrcGroup=function(e){let t=e.substring(13).split(" ");return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}},em.getMid=function(e){let t=em.matchPrefix(e,"a=mid:")[0];if(t)return t.substring(6)},em.parseFingerprint=function(e){let t=e.substring(14).split(" ");return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}},em.getDtlsParameters=function(e,t){return{role:"auto",fingerprints:em.matchPrefix(e+t,"a=fingerprint:").map(em.parseFingerprint)}},em.writeDtlsParameters=function(e,t){let n="a=setup:"+t+"\r\n";return e.fingerprints.forEach(e=>{n+="a=fingerprint:"+e.algorithm+" "+e.value+"\r\n"}),n},em.parseCryptoLine=function(e){let t=e.substring(9).split(" ");return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}},em.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+("object"==typeof e.keyParams?em.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+"\r\n"},em.parseCryptoKeyParams=function(e){if(0!==e.indexOf("inline:"))return null;let t=e.substring(7).split("|");return{keyMethod:"inline",keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(":")[0]:void 0,mkiLength:t[2]?t[2].split(":")[1]:void 0}},em.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},em.getCryptoParameters=function(e,t){return em.matchPrefix(e+t,"a=crypto:").map(em.parseCryptoLine)},em.getIceParameters=function(e,t){let n=em.matchPrefix(e+t,"a=ice-ufrag:")[0],r=em.matchPrefix(e+t,"a=ice-pwd:")[0];return n&&r?{usernameFragment:n.substring(12),password:r.substring(10)}:null},em.writeIceParameters=function(e){let t="a=ice-ufrag:"+e.usernameFragment+"\r\na=ice-pwd:"+e.password+"\r\n";return e.iceLite&&(t+="a=ice-lite\r\n"),t},em.parseRtpParameters=function(e){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=em.splitLines(e)[0].split(" ");t.profile=n[2];for(let r=3;r<n.length;r++){let i=n[r],o=em.matchPrefix(e,"a=rtpmap:"+i+" ")[0];if(o){let n=em.parseRtpMap(o),r=em.matchPrefix(e,"a=fmtp:"+i+" ");switch(n.parameters=r.length?em.parseFmtp(r[0]):{},n.rtcpFeedback=em.matchPrefix(e,"a=rtcp-fb:"+i+" ").map(em.parseRtcpFb),t.codecs.push(n),n.name.toUpperCase()){case"RED":case"ULPFEC":t.fecMechanisms.push(n.name.toUpperCase())}}}em.matchPrefix(e,"a=extmap:").forEach(e=>{t.headerExtensions.push(em.parseExtmap(e))});let r=em.matchPrefix(e,"a=rtcp-fb:* ").map(em.parseRtcpFb);return t.codecs.forEach(e=>{r.forEach(t=>{e.rtcpFeedback.find(e=>e.type===t.type&&e.parameter===t.parameter)||e.rtcpFeedback.push(t)})}),t},em.writeRtpDescription=function(e,t){let n="";n+="m="+e+" "+(t.codecs.length>0?"9":"0")+" "+(t.profile||"UDP/TLS/RTP/SAVPF")+" "+t.codecs.map(e=>void 0!==e.preferredPayloadType?e.preferredPayloadType:e.payloadType).join(" ")+"\r\nc=IN IP4 0.0.0.0\r\na=rtcp:9 IN IP4 0.0.0.0\r\n",t.codecs.forEach(e=>{n+=em.writeRtpMap(e)+em.writeFmtp(e)+em.writeRtcpFb(e)});let r=0;return t.codecs.forEach(e=>{e.maxptime>r&&(r=e.maxptime)}),r>0&&(n+="a=maxptime:"+r+"\r\n"),t.headerExtensions&&t.headerExtensions.forEach(e=>{n+=em.writeExtmap(e)}),n},em.parseRtpEncodingParameters=function(e){let t;let n=[],r=em.parseRtpParameters(e),i=-1!==r.fecMechanisms.indexOf("RED"),o=-1!==r.fecMechanisms.indexOf("ULPFEC"),s=em.matchPrefix(e,"a=ssrc:").map(e=>em.parseSsrcMedia(e)).filter(e=>"cname"===e.attribute),a=s.length>0&&s[0].ssrc,c=em.matchPrefix(e,"a=ssrc-group:FID").map(e=>e.substring(17).split(" ").map(e=>parseInt(e,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(t=c[0][1]),r.codecs.forEach(e=>{if("RTX"===e.name.toUpperCase()&&e.parameters.apt){let r={ssrc:a,codecPayloadType:parseInt(e.parameters.apt,10)};a&&t&&(r.rtx={ssrc:t}),n.push(r),i&&((r=JSON.parse(JSON.stringify(r))).fec={ssrc:a,mechanism:o?"red+ulpfec":"red"},n.push(r))}}),0===n.length&&a&&n.push({ssrc:a});let l=em.matchPrefix(e,"b=");return l.length&&(l=0===l[0].indexOf("b=TIAS:")?parseInt(l[0].substring(7),10):0===l[0].indexOf("b=AS:")?950*parseInt(l[0].substring(5),10)-16e3:void 0,n.forEach(e=>{e.maxBitrate=l})),n},em.parseRtcpParameters=function(e){let t={},n=em.matchPrefix(e,"a=ssrc:").map(e=>em.parseSsrcMedia(e)).filter(e=>"cname"===e.attribute)[0];n&&(t.cname=n.value,t.ssrc=n.ssrc);let r=em.matchPrefix(e,"a=rtcp-rsize");t.reducedSize=r.length>0,t.compound=0===r.length;let i=em.matchPrefix(e,"a=rtcp-mux");return t.mux=i.length>0,t},em.writeRtcpParameters=function(e){let t="";return e.reducedSize&&(t+="a=rtcp-rsize\r\n"),e.mux&&(t+="a=rtcp-mux\r\n"),void 0!==e.ssrc&&e.cname&&(t+="a=ssrc:"+e.ssrc+" cname:"+e.cname+"\r\n"),t},em.parseMsid=function(e){let t;let n=em.matchPrefix(e,"a=msid:");if(1===n.length)return{stream:(t=n[0].substring(7).split(" "))[0],track:t[1]};let r=em.matchPrefix(e,"a=ssrc:").map(e=>em.parseSsrcMedia(e)).filter(e=>"msid"===e.attribute);if(r.length>0)return{stream:(t=r[0].value.split(" "))[0],track:t[1]}},em.parseSctpDescription=function(e){let t;let n=em.parseMLine(e),r=em.matchPrefix(e,"a=max-message-size:");r.length>0&&(t=parseInt(r[0].substring(19),10)),isNaN(t)&&(t=65536);let i=em.matchPrefix(e,"a=sctp-port:");if(i.length>0)return{port:parseInt(i[0].substring(12),10),protocol:n.fmt,maxMessageSize:t};let o=em.matchPrefix(e,"a=sctpmap:");if(o.length>0){let e=o[0].substring(10).split(" ");return{port:parseInt(e[0],10),protocol:e[1],maxMessageSize:t}}},em.writeSctpDescription=function(e,t){let n=[];return n="DTLS/SCTP"!==e.protocol?["m="+e.kind+" 9 "+e.protocol+" "+t.protocol+"\r\n","c=IN IP4 0.0.0.0\r\n","a=sctp-port:"+t.port+"\r\n"]:["m="+e.kind+" 9 "+e.protocol+" "+t.port+"\r\n","c=IN IP4 0.0.0.0\r\n","a=sctpmap:"+t.port+" "+t.protocol+" 65535\r\n"],void 0!==t.maxMessageSize&&n.push("a=max-message-size:"+t.maxMessageSize+"\r\n"),n.join("")},em.generateSessionId=function(){return Math.random().toString().substr(2,22)},em.writeSessionBoilerplate=function(e,t,n){return"v=0\r\no="+(n||"thisisadapterortc")+" "+(e||em.generateSessionId())+" "+(void 0!==t?t:2)+" IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n"},em.getDirection=function(e,t){let n=em.splitLines(e);for(let e=0;e<n.length;e++)switch(n[e]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return n[e].substring(2)}return t?em.getDirection(t):"sendrecv"},em.getKind=function(e){return em.splitLines(e)[0].split(" ")[0].substring(2)},em.isRejected=function(e){return"0"===e.split(" ",2)[1]},em.parseMLine=function(e){let t=em.splitLines(e)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}},em.parseOLine=function(e){let t=em.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}},em.isValidSDP=function(e){if("string"!=typeof e||0===e.length)return!1;let t=em.splitLines(e);for(let e=0;e<t.length;e++)if(t[e].length<2||"="!==t[e].charAt(1))return!1;return!0},ef=em;let eS=function({window:e}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let n=function(e){let t={browser:null,version:null};if(void 0===e||!e.navigator||!e.navigator.userAgent)return t.browser="Not a browser.",t;let{navigator:n}=e;if(n.userAgentData&&n.userAgentData.brands){let e=n.userAgentData.brands.find(e=>"Chromium"===e.brand);if(e)return{browser:"chrome",version:parseInt(e.version,10)}}return n.mozGetUserMedia?(t.browser="firefox",t.version=p(n.userAgent,/Firefox\/(\d+)\./,1)):n.webkitGetUserMedia||!1===e.isSecureContext&&e.webkitRTCPeerConnection?(t.browser="chrome",t.version=p(n.userAgent,/Chrom(e|ium)\/(\d+)\./,2)):e.RTCPeerConnection&&n.userAgent.match(/AppleWebKit\/(\d+)\./)?(t.browser="safari",t.version=p(n.userAgent,/AppleWebKit\/(\d+)\./,1),t.supportsUnifiedPlan=e.RTCRtpTransceiver&&"currentDirection"in e.RTCRtpTransceiver.prototype):t.browser="Not a supported browser.",t}(e),r={browserDetails:n,commonShim:eu,extractVersion:p,disableLog:h,disableWarnings:u,sdp:ef};switch(n.browser){case"chrome":if(!j||!j.shimPeerConnection||!t.shimChrome){f("Chrome shim is not included in this adapter release.");break}if(null===n.version){f("Chrome shim can not determine version, not shimming.");break}f("adapter.js shimming chrome."),r.browserShim=j,ek(e,n),eT(e,n),j.shimGetUserMedia(e,n),j.shimMediaStream(e,n),j.shimPeerConnection(e,n),j.shimOnTrack(e,n),j.shimAddTrackRemoveTrack(e,n),j.shimGetSendersWithDtmf(e,n),j.shimSenderReceiverGetStats(e,n),j.fixNegotiationNeeded(e,n),eg(e,n),ey(e,n),eb(e,n),e_(e,n),eC(e,n),ev(e,n);break;case"firefox":if(!V||!V.shimPeerConnection||!t.shimFirefox){f("Firefox shim is not included in this adapter release.");break}f("adapter.js shimming firefox."),r.browserShim=V,ek(e,n),eT(e,n),V.shimGetUserMedia(e,n),V.shimPeerConnection(e,n),V.shimOnTrack(e,n),V.shimRemoveStream(e,n),V.shimSenderGetStats(e,n),V.shimReceiverGetStats(e,n),V.shimRTCDataChannel(e,n),V.shimAddTransceiver(e,n),V.shimGetParameters(e,n),V.shimCreateOffer(e,n),V.shimCreateAnswer(e,n),eg(e,n),eb(e,n),e_(e,n),eC(e,n);break;case"safari":if(!er||!t.shimSafari){f("Safari shim is not included in this adapter release.");break}f("adapter.js shimming safari."),r.browserShim=er,ek(e,n),eT(e,n),er.shimRTCIceServerUrls(e,n),er.shimCreateOfferLegacy(e,n),er.shimCallbacksAPI(e,n),er.shimLocalStreamsAPI(e,n),er.shimRemoteStreamsAPI(e,n),er.shimTrackEventTransceiver(e,n),er.shimGetUserMedia(e,n),er.shimAudioContext(e,n),eg(e,n),ey(e,n),e_(e,n),eC(e,n),ev(e,n);break;default:f("Unsupported browser!")}return r}({window:"undefined"==typeof window?void 0:window}),eR=eS.default||eS,eP=new class{isWebRTCSupported(){return"undefined"!=typeof RTCPeerConnection}isBrowserSupported(){let e=this.getBrowser(),t=this.getVersion();return!!this.supportedBrowsers.includes(e)&&("chrome"===e?t>=this.minChromeVersion:"firefox"===e?t>=this.minFirefoxVersion:"safari"===e&&!this.isIOS&&t>=this.minSafariVersion)}getBrowser(){return eR.browserDetails.browser}getVersion(){return eR.browserDetails.version||0}isUnifiedPlanSupported(){let e;let t=this.getBrowser(),n=eR.browserDetails.version||0;if("chrome"===t&&n<this.minChromeVersion)return!1;if("firefox"===t&&n>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let r=!1;try{(e=new RTCPeerConnection).addTransceiver("audio"),r=!0}catch(e){}finally{e&&e.close()}return r}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS="undefined"!=typeof navigator&&["iPad","iPhone","iPod"].includes(navigator.platform),this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},ew=e=>!e||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(e),eE=()=>Math.random().toString(36).slice(2),eD={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},ex=new class extends n{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(e){e.target&&t(e.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=255&e.charCodeAt(n);return t.buffer}isSecure(){return"https:"===location.protocol}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=eD,this.browser=eP.getBrowser(),this.browserVersion=eP.getVersion(),this.pack=o,this.unpack=i,this.supports=function(){let e;let t={browser:eP.isBrowserSupported(),webRTC:eP.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;try{let n;e=new RTCPeerConnection(eD),t.audioVideo=!0;try{n=e.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!n.ordered;try{n.binaryType="blob",t.binaryBlob=!eP.isIOS}catch(e){}}catch(e){}finally{n&&n.close()}}catch(e){}finally{e&&e.close()}return t}(),this.validateId=ew,this.randomToken=eE}};(_=P||(P={}))[_.Disabled=0]="Disabled",_[_.Errors=1]="Errors",_[_.Warnings=2]="Warnings",_[_.All=3]="All";var eI=new class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=["PeerJS: ",...t];for(let e in n)n[e]instanceof Error&&(n[e]="("+n[e].name+") "+n[e].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},eM={},eO=Object.prototype.hasOwnProperty,ej="~";function eL(){}function eA(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function eB(e,t,n,r,i){if("function"!=typeof n)throw TypeError("The listener must be a function");var o=new eA(n,r||e,i),s=ej?ej+t:t;return e._events[s]?e._events[s].fn?e._events[s]=[e._events[s],o]:e._events[s].push(o):(e._events[s]=o,e._eventsCount++),e}function eF(e,t){0==--e._eventsCount?e._events=new eL:delete e._events[t]}function eU(){this._events=new eL,this._eventsCount=0}Object.create&&(eL.prototype=Object.create(null),new eL().__proto__||(ej=!1)),eU.prototype.eventNames=function(){var e,t,n=[];if(0===this._eventsCount)return n;for(t in e=this._events)eO.call(e,t)&&n.push(ej?t.slice(1):t);return Object.getOwnPropertySymbols?n.concat(Object.getOwnPropertySymbols(e)):n},eU.prototype.listeners=function(e){var t=ej?ej+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,i=n.length,o=Array(i);r<i;r++)o[r]=n[r].fn;return o},eU.prototype.listenerCount=function(e){var t=ej?ej+e:e,n=this._events[t];return n?n.fn?1:n.length:0},eU.prototype.emit=function(e,t,n,r,i,o){var s=ej?ej+e:e;if(!this._events[s])return!1;var a,c,l=this._events[s],p=arguments.length;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),p){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,r),!0;case 5:return l.fn.call(l.context,t,n,r,i),!0;case 6:return l.fn.call(l.context,t,n,r,i,o),!0}for(c=1,a=Array(p-1);c<p;c++)a[c-1]=arguments[c];l.fn.apply(l.context,a)}else{var d,h=l.length;for(c=0;c<h;c++)switch(l[c].once&&this.removeListener(e,l[c].fn,void 0,!0),p){case 1:l[c].fn.call(l[c].context);break;case 2:l[c].fn.call(l[c].context,t);break;case 3:l[c].fn.call(l[c].context,t,n);break;case 4:l[c].fn.call(l[c].context,t,n,r);break;default:if(!a)for(d=1,a=Array(p-1);d<p;d++)a[d-1]=arguments[d];l[c].fn.apply(l[c].context,a)}}return!0},eU.prototype.on=function(e,t,n){return eB(this,e,t,n,!1)},eU.prototype.once=function(e,t,n){return eB(this,e,t,n,!0)},eU.prototype.removeListener=function(e,t,n,r){var i=ej?ej+e:e;if(!this._events[i])return this;if(!t)return eF(this,i),this;var o=this._events[i];if(o.fn)o.fn!==t||r&&!o.once||n&&o.context!==n||eF(this,i);else{for(var s=0,a=[],c=o.length;s<c;s++)(o[s].fn!==t||r&&!o[s].once||n&&o[s].context!==n)&&a.push(o[s]);a.length?this._events[i]=1===a.length?a[0]:a:eF(this,i)}return this},eU.prototype.removeAllListeners=function(e){var t;return e?(t=ej?ej+e:e,this._events[t]&&eF(this,t)):(this._events=new eL,this._eventsCount=0),this},eU.prototype.off=eU.prototype.removeListener,eU.prototype.addListener=eU.prototype.on,eU.prefixed=ej,eU.EventEmitter=eU,eM=eU,(C=w||(w={})).Data="data",C.Media="media",(b=E||(E={})).BrowserIncompatible="browser-incompatible",b.Disconnected="disconnected",b.InvalidID="invalid-id",b.InvalidKey="invalid-key",b.Network="network",b.PeerUnavailable="peer-unavailable",b.SslUnavailable="ssl-unavailable",b.ServerError="server-error",b.SocketError="socket-error",b.SocketClosed="socket-closed",b.UnavailableID="unavailable-id",b.WebRTC="webrtc",(v=D||(D={})).NegotiationFailed="negotiation-failed",v.ConnectionClosed="connection-closed",(k=x||(x={})).NotOpenYet="not-open-yet",k.MessageToBig="message-too-big",(T=I||(I={})).Binary="binary",T.BinaryUTF8="binary-utf8",T.JSON="json",T.None="raw",(S=M||(M={})).Message="message",S.Disconnected="disconnected",S.Error="error",S.Close="close",(R=O||(O={})).Heartbeat="HEARTBEAT",R.Candidate="CANDIDATE",R.Offer="OFFER",R.Answer="ANSWER",R.Open="OPEN",R.Error="ERROR",R.IdTaken="ID-TAKEN",R.InvalidKey="INVALID-KEY",R.Leave="LEAVE",R.Expire="EXPIRE";var ez={};ez=JSON.parse('{"name":"peerjs","version":"1.5.4","keywords":["peerjs","webrtc","p2p","rtc"],"description":"PeerJS client","homepage":"https://peerjs.com","bugs":{"url":"https://github.com/peers/peerjs/issues"},"repository":{"type":"git","url":"https://github.com/peers/peerjs"},"license":"MIT","contributors":["Michelle Bu <michelle@michellebu.com>","afrokick <devbyru@gmail.com>","ericz <really.ez@gmail.com>","Jairo <kidandcat@gmail.com>","Jonas Gloning <34194370+jonasgloning@users.noreply.github.com>","Jairo Caro-Accino Viciana <jairo@galax.be>","Carlos Caballero <carlos.caballero.gonzalez@gmail.com>","hc <hheennrryy@gmail.com>","Muhammad Asif <capripio@gmail.com>","PrashoonB <prashoonbhattacharjee@gmail.com>","Harsh Bardhan Mishra <47351025+HarshCasper@users.noreply.github.com>","akotynski <aleksanderkotbury@gmail.com>","lmb <i@lmb.io>","Jairooo <jairocaro@msn.com>","Moritz Stückler <moritz.stueckler@gmail.com>","Simon <crydotsnakegithub@gmail.com>","Denis Lukov <denismassters@gmail.com>","Philipp Hancke <fippo@andyet.net>","Hans Oksendahl <hansoksendahl@gmail.com>","Jess <jessachandler@gmail.com>","khankuan <khankuan@gmail.com>","DUODVK <kurmanov.work@gmail.com>","XiZhao <kwang1imsa@gmail.com>","Matthias Lohr <matthias@lohr.me>","=frank tree <=frnktrb@googlemail.com>","Andre Eckardt <aeckardt@outlook.com>","Chris Cowan <agentme49@gmail.com>","Alex Chuev <alex@chuev.com>","alxnull <alxnull@e.mail.de>","Yemel Jardi <angel.jardi@gmail.com>","Ben Parnell <benjaminparnell.94@gmail.com>","Benny Lichtner <bennlich@gmail.com>","fresheneesz <bitetrudpublic@gmail.com>","bob.barstead@exaptive.com <bob.barstead@exaptive.com>","chandika <chandika@gmail.com>","emersion <contact@emersion.fr>","Christopher Van <cvan@users.noreply.github.com>","eddieherm <edhermoso@gmail.com>","Eduardo Pinho <enet4mikeenet@gmail.com>","Evandro Zanatta <ezanatta@tray.net.br>","Gardner Bickford <gardner@users.noreply.github.com>","Gian Luca <gianluca.cecchi@cynny.com>","PatrickJS <github@gdi2290.com>","jonnyf <github@jonathanfoss.co.uk>","Hizkia Felix <hizkifw@gmail.com>","Hristo Oskov <hristo.oskov@gmail.com>","Isaac Madwed <i.madwed@gmail.com>","Ilya Konanykhin <ilya.konanykhin@gmail.com>","jasonbarry <jasbarry@me.com>","Jonathan Burke <jonathan.burke.1311@googlemail.com>","Josh Hamit <josh.hamit@gmail.com>","Jordan Austin <jrax86@gmail.com>","Joel Wetzell <jwetzell@yahoo.com>","xizhao <kevin.wang@cloudera.com>","Alberto Torres <kungfoobar@gmail.com>","Jonathan Mayol <mayoljonathan@gmail.com>","Jefferson Felix <me@jsfelix.dev>","Rolf Erik Lekang <me@rolflekang.com>","Kevin Mai-Husan Chia <mhchia@users.noreply.github.com>","Pepijn de Vos <pepijndevos@gmail.com>","JooYoung <qkdlql@naver.com>","Tobias Speicher <rootcommander@gmail.com>","Steve Blaurock <sblaurock@gmail.com>","Kyrylo Shegeda <shegeda@ualberta.ca>","Diwank Singh Tomer <singh@diwank.name>","Sören Balko <Soeren.Balko@gmail.com>","Arpit Solanki <solankiarpit1997@gmail.com>","Yuki Ito <yuki@gnnk.net>","Artur Zayats <zag2art@gmail.com>"],"funding":{"type":"opencollective","url":"https://opencollective.com/peer"},"collective":{"type":"opencollective","url":"https://opencollective.com/peer"},"files":["dist/*"],"sideEffects":["lib/global.ts","lib/supports.ts"],"main":"dist/bundler.cjs","module":"dist/bundler.mjs","browser-minified":"dist/peerjs.min.js","browser-unminified":"dist/peerjs.js","browser-minified-msgpack":"dist/serializer.msgpack.mjs","types":"dist/types.d.ts","engines":{"node":">= 14"},"targets":{"types":{"source":"lib/exports.ts"},"main":{"source":"lib/exports.ts","sourceMap":{"inlineSources":true}},"module":{"source":"lib/exports.ts","includeNodeModules":["eventemitter3"],"sourceMap":{"inlineSources":true}},"browser-minified":{"context":"browser","outputFormat":"global","optimize":true,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 80, safari >= 15"},"source":"lib/global.ts"},"browser-unminified":{"context":"browser","outputFormat":"global","optimize":false,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 80, safari >= 15"},"source":"lib/global.ts"},"browser-minified-msgpack":{"context":"browser","outputFormat":"esmodule","isLibrary":true,"optimize":true,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 102, safari >= 15"},"source":"lib/dataconnection/StreamConnection/MsgPack.ts"}},"scripts":{"contributors":"git-authors-cli --print=false && prettier --write package.json && git add package.json package-lock.json && git commit -m \\"chore(contributors): update and sort contributors list\\"","check":"tsc --noEmit && tsc -p e2e/tsconfig.json --noEmit","watch":"parcel watch","build":"rm -rf dist && parcel build","prepublishOnly":"npm run build","test":"jest","test:watch":"jest --watch","coverage":"jest --coverage --collectCoverageFrom=\\"./lib/**\\"","format":"prettier --write .","format:check":"prettier --check .","semantic-release":"semantic-release","e2e":"wdio run e2e/wdio.local.conf.ts","e2e:bstack":"wdio run e2e/wdio.bstack.conf.ts"},"devDependencies":{"@parcel/config-default":"^2.9.3","@parcel/packager-ts":"^2.9.3","@parcel/transformer-typescript-tsc":"^2.9.3","@parcel/transformer-typescript-types":"^2.9.3","@semantic-release/changelog":"^6.0.1","@semantic-release/git":"^10.0.1","@swc/core":"^1.3.27","@swc/jest":"^0.2.24","@types/jasmine":"^4.3.4","@wdio/browserstack-service":"^8.11.2","@wdio/cli":"^8.11.2","@wdio/globals":"^8.11.2","@wdio/jasmine-framework":"^8.11.2","@wdio/local-runner":"^8.11.2","@wdio/spec-reporter":"^8.11.2","@wdio/types":"^8.10.4","http-server":"^14.1.1","jest":"^29.3.1","jest-environment-jsdom":"^29.3.1","mock-socket":"^9.0.0","parcel":"^2.9.3","prettier":"^3.0.0","semantic-release":"^21.0.0","ts-node":"^10.9.1","typescript":"^5.0.0","wdio-geckodriver-service":"^5.0.1"},"dependencies":{"@msgpack/msgpack":"^2.8.0","eventemitter3":"^4.0.7","peerjs-js-binarypack":"^2.1.0","webrtc-adapter":"^9.0.0"},"alias":{"process":false,"buffer":false}}');class eN extends eM.EventEmitter{start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;!this._socket&&this._disconnected&&(this._socket=new WebSocket(n+"&version="+ez.version),this._disconnected=!1,this._socket.onmessage=e=>{let t;try{t=JSON.parse(e.data),eI.log("Server message received:",t)}catch(t){eI.log("Invalid server message",e.data);return}this.emit(M.Message,t)},this._socket.onclose=e=>{this._disconnected||(eI.log("Socket closed.",e),this._cleanup(),this._disconnected=!0,this.emit(M.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),eI.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){eI.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:O.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&1===this._socket.readyState}_sendQueuedMessages(){let e=[...this._messagesQueue];for(let t of(this._messagesQueue=[],e))this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(M.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}constructor(e,t,n,r,i,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[],this._baseUrl=(e?"wss://":"ws://")+t+":"+n+r+"peerjs?key="+i}}class e${startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===w.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},i=t.createDataChannel(n.label,r);n._initializeDataChannel(i),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){eI.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,i=this.connection.provider;eI.log("Listening for ICE candidates."),e.onicecandidate=e=>{e.candidate&&e.candidate.candidate&&(eI.log(`Received ICE candidates for ${t}:`,e.candidate),i.socket.send({type:O.Candidate,payload:{candidate:e.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":eI.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(D.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":eI.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(D.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":eI.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{}}this.connection.emit("iceStateChanged",e.iceConnectionState)},eI.log("Listening for data channel"),e.ondatachannel=e=>{eI.log("Received data channel");let r=e.channel;i.getConnection(t,n)._initializeDataChannel(r)},eI.log("Listening for remote stream"),e.ontrack=e=>{eI.log("Received remote stream");let r=e.streams[0],o=i.getConnection(t,n);o.type===w.Media&&this._addStreamToMediaConnection(r,o)}}cleanup(){eI.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t="closed"!==e.signalingState,n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&"closed"!==r.readyState),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);eI.log("Created offer."),this.connection.options.sdpTransform&&"function"==typeof this.connection.options.sdpTransform&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),eI.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===w.Data){let e=this.connection;r={...r,label:e.label,reliable:e.reliable,serialization:e.serialization}}t.socket.send({type:O.Offer,payload:r,dst:this.connection.peer})}catch(e){"OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"!=e&&(t.emitError(E.WebRTC,e),eI.log("Failed to setLocalDescription, ",e))}}catch(e){t.emitError(E.WebRTC,e),eI.log("Failed to createOffer, ",e)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();eI.log("Created answer."),this.connection.options.sdpTransform&&"function"==typeof this.connection.options.sdpTransform&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),eI.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:O.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(e){t.emitError(E.WebRTC,e),eI.log("Failed to setLocalDescription, ",e)}}catch(e){t.emitError(E.WebRTC,e),eI.log("Failed to create answer, ",e)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;eI.log("Setting remote description",t);try{await n.setRemoteDescription(t),eI.log(`Set remoteDescription:${e} for:${this.connection.peer}`),"OFFER"===e&&await this._makeAnswer()}catch(e){r.emitError(E.WebRTC,e),eI.log("Failed to setRemoteDescription, ",e)}}async handleCandidate(e){eI.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),eI.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(E.WebRTC,e),eI.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(e,t){if(eI.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return eI.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){eI.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}constructor(e){this.connection=e}}class eJ extends eM.EventEmitter{emitError(e,t){eI.error("Error:",t),this.emit("error",new eV(`${e}`,t))}}class eV extends Error{constructor(e,t){"string"==typeof t?super(t):(super(),Object.assign(this,t)),this.type=e}}class eG extends eJ{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}class eW extends eG{get type(){return w.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{eI.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{eI.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){eI.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case O.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case O.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:eI.warn(`Unrecognized message type:${t} from peer:${this.peer}`)}}answer(e,t={}){if(this._localStream){eI.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}for(let n of(this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e}),this.provider._getMessages(this.connectionId)))this.handleMessage(n);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||eW.ID_PREFIX+ex.randomToken(),this._negotiator=new e$(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}}eW.ID_PREFIX="mc_";class eH{_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:r,path:i,key:o}=this._options,s=new URL(`${t}://${n}:${r}${i}${o}/${e}`);return s.searchParams.set("ts",`${Date.now()}${Math.random()}`),s.searchParams.set("version",ez.version),fetch(s.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(200!==e.status)throw Error(`Error. Status:${e.status}`);return e.text()}catch(t){eI.error("Error retrieving ID",t);let e="";throw"/"===this._options.path&&this._options.host!==ex.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(200!==e.status){if(401===e.status){let e="";throw e=this._options.host===ex.CLOUD_HOST?"It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":"You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",Error("It doesn't look like you have permission to list peers IDs. "+e)}throw Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw eI.error("Error retrieving list peers",e),Error("Could not get list peers from the server."+e)}}constructor(e){this._options=e}}class eY extends eG{get type(){return w.Data}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{eI.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{eI.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{eI.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(x.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case O.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case O.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:eI.warn("Unrecognized message type:",e.type,"from peer:",this.peer)}}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||eY.ID_PREFIX+eE(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new e$(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}}eY.ID_PREFIX="dc_",eY.MAX_BUFFERED_AMOUNT=8388608;class eK extends eY{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>eY.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(e){return eI.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||0===this._buffer.length)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class eX extends eK{close(e){super.close(e),this._chunkedData={}}_handleDataMessage({data:e}){let t=i(e),n=t.__peerData;if(n){if("close"===n.type){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let e=function(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}(n.data);this._handleDataMessage({data:e})}}_send(e,t){let n=o(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);for(let e of(eI.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`),t))this.send(e,!0)}constructor(e,t,r){super(e,t,r),this.chunker=new n,this.serialization=I.Binary,this._chunkedData={}}}class eq extends eK{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=I.None}}class eQ extends eK{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&"close"===n.type){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=ex.chunkedMTU){this.emitError(x.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=I.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class eZ extends eJ{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}_createServerConnection(){let e=new eN(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(M.Message,e=>{this._handleMessage(e)}),e.on(M.Error,e=>{this._abort(E.SocketError,e)}),e.on(M.Disconnected,()=>{this.disconnected||(this.emitError(E.Network,"Lost connection to server."),this.disconnect())}),e.on(M.Close,()=>{this.disconnected||this._abort(E.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case O.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case O.Error:this._abort(E.ServerError,n.msg);break;case O.IdTaken:this._abort(E.UnavailableID,`ID "${this.id}" is taken`);break;case O.InvalidKey:this._abort(E.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case O.Leave:eI.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case O.Expire:this.emitError(E.PeerUnavailable,`Could not connect to peer ${r}`);break;case O.Offer:{let e=n.connectionId,t=this.getConnection(r,e);if(t&&(t.close(),eI.warn(`Offer received for existing Connection ID:${e}`)),n.type===w.Media){let i=new eW(r,this,{connectionId:e,_payload:n,metadata:n.metadata});t=i,this._addConnection(r,t),this.emit("call",i)}else if(n.type===w.Data){let i=new this._serializers[n.serialization](r,this,{connectionId:e,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});t=i,this._addConnection(r,t),this.emit("connection",i)}else{eI.warn(`Received malformed connection type:${n.type}`);return}for(let n of this._getMessages(e))t.handleMessage(n);break}default:{if(!n){eI.warn(`You received a malformed message from ${r} of type ${t}`);return}let i=n.connectionId,o=this.getConnection(r,i);o&&o.peerConnection?o.handleMessage(e):i?this._storeMessage(i,e):eI.warn("You received an unrecognized message:",e)}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){eI.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(E.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){eI.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(E.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){eI.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new eW(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){eI.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);-1!==n&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let e of n)if(e.connectionId===t)return e;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){eI.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(eI.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let e of t)e.close()}disconnect(){if(this.disconnected)return;let e=this.id;eI.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)eI.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw Error("This peer cannot reconnect to the server. It has already been destroyed.");else if(this.disconnected||this.open)throw Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`);else eI.error("In a hurry? We're still trying to make the initial connection!")}listAllPeers(e=e=>{}){this._api.listAllPeers().then(t=>e(t)).catch(e=>this._abort(E.ServerError,e))}constructor(e,t){let n;if(super(),this._serializers={raw:eq,json:eQ,binary:eX,"binary-utf8":eX,default:eX},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map,e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:ex.CLOUD_HOST,port:ex.CLOUD_PORT,path:"/",key:eZ.DEFAULT_KEY,token:ex.randomToken(),config:ex.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},"/"===this._options.host&&(this._options.host=window.location.hostname),this._options.path&&("/"!==this._options.path[0]&&(this._options.path="/"+this._options.path),"/"!==this._options.path[this._options.path.length-1]&&(this._options.path+="/")),void 0===this._options.secure&&this._options.host!==ex.CLOUD_HOST?this._options.secure=ex.isSecure():this._options.host==ex.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&eI.setLogFunction(this._options.logFunction),eI.logLevel=this._options.debug||0,this._api=new eH(t),this._socket=this._createServerConnection(),!ex.supports.audioVideo&&!ex.supports.data){this._delayedAbort(E.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!ex.validateId(n)){this._delayedAbort(E.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(e=>this._initialize(e)).catch(e=>this._abort(E.ServerError,e))}}eZ.DEFAULT_KEY="peerjs",window.peerjs={Peer:eZ,util:ex},window.Peer=eZ})();

/* ==== mp.js ==== */
/* ============================================================
   kocik's arcade - MULTIPLAYER (PeerJS, host-authoritative)

   - rooms with a random 4-digit code (create / join)
   - host sees the lobby and can kick players
   - auto-paired games: Tic-Tac-Toe, Rock Paper Scissors,
     Guess the Number, Connect Four, Chess, + everything in mpgames.js
     (Pong, Penalty, Matchsticks, Blackjack)
   - screen mirror: everyone can WATCH what others are playing
   ============================================================ */
if (!String.prototype.trim) {
  String.prototype.trim = function () { return this.replace(/^\s+|\s+$/g, ""); };
}

var MP = {
  peer: null,
  conn: null,
  conns: {},
  isHost: false,
  roomCode: null,
  selfId: null,
  selfName: "",
  players: [],
  screens: {},
  watch: null,
  watchBox: null,
  matches: {},
  q: {},
  match: null,
  queueGame: null,
  onGame: null,
  mirrorT: 0,
  mirrorLobby: true
};

MP.inRoom = function () {
  return !!MP.roomCode;
};

/* STUN for same/normal networks, free TURN relay for cross-network
   (phone on cellular, friend's headset behind its own router...) */
var MP_ICE = {
  iceServers: [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
    { urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443"],
      username: "openrelayproject", credential: "openrelayproject" }
  ]
};

function mpVal(id) {
  var el = document.getElementById(id);
  var v = el ? String(el.value || "").trim() : "";
  return v;
}

function mpName(id) {
  for (var i = 0; i < MP.players.length; i++) {
    if (MP.players[i].id === id) return MP.players[i].name;
  }
  return "?";
}

function mpSendMsg(m) {
  if (MP.isHost) {
    mpHostData({ peer: MP.selfId, send: function () {} }, m);
  } else if (MP.conn) {
    try { MP.conn.send(m); } catch (e) {}
  }
}

function mpDeliver(id, m) {
  if (id === MP.selfId) { mpClientOnData(m); return; }
  var c = MP.conns[id];
  if (c) { try { c.send(m); } catch (e) {} }
}

function mpBroadcast(m, exceptId) {
  for (var id in MP.conns) {
    if (exceptId && id === exceptId) continue;
    try { MP.conns[id].send(m); } catch (e) {}
  }
}

function mpResetState() {
  for (var mid in MP.matches) {
    if (MP.matches[mid] && MP.matches[mid].timer) clearInterval(MP.matches[mid].timer);
  }
  MP.isHost = false;
  MP.roomCode = null;
  MP.selfId = null;
  MP.conns = {};
  MP.players = [];
  MP.screens = {};
  MP.matches = {};
  MP.q = {};
  MP.match = null;
  MP.queueGame = null;
  MP.onGame = null;
  MP.conn = null;
}

function mpStopMirror() {
  if (MP.mirrorT) { clearInterval(MP.mirrorT); MP.mirrorT = 0; }
}

function mpStartMirror() {
  if (MP.mirrorT) return;
  MP.mirrorLobby = true;
  MP.mirrorT = setInterval(mpMirrorTick, 800);
}

function mpStrip(html) {
  html = String(html).replace(/\sid="[^"]*"/g, "");
  html = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  if (html.length > 70000) html = html.substring(0, 70000);
  return html;
}

function mpMirrorTick() {
  if (!MP.inRoom()) return;
  var lobbyView = currentView === renderMenu ||
    (typeof renderRoom !== "undefined" && currentView === renderRoom) ||
    (typeof renderWaiting !== "undefined" && currentView === renderWaiting);
  if (lobbyView) {
    if (!MP.mirrorLobby) {
      MP.mirrorLobby = true;
      mpSendMsg({ t: "screen", off: true });
    }
    return;
  }
  MP.mirrorLobby = false;
  var appEl = document.getElementById("app");
  if (!appEl) return;
  var title = "";
  var tt = document.querySelector ? document.querySelector(".game-title") : null;
  if (tt) title = tt.textContent || "";
  mpSendMsg({ t: "screen", title: title, html: mpStrip(appEl.innerHTML) });
}

/* ============================================================
   CREATE / JOIN / LEAVE
   ============================================================ */
function mpDefaultName(v) {
  v = String(v || "").replace(/[<>]/g, "").substring(0, 16);
  if (!v) v = "Player-" + ri(100, 999);
  return v;
}

function mpShowCreate() {
  if (typeof Peer === "undefined") { toast(t("mpNoLib")); return; }
  var body = mountPanel("mpCreate");
  body.innerHTML =
    '<p class="hint">' + esc(t("mpHint")) + "</p>" +
    '<div class="mp-row"><input class="text-input" id="mp-name" maxlength="16" placeholder="' +
      esc(t("mpYourName")) + '"></div>' +
    '<div class="mp-row"><button class="btn" id="mp-go" type="button">' +
      esc(t("mpCreateGo")) + "</button></div>";
  document.getElementById("mp-go").onclick = function () {
    mpCreate(mpVal("mp-name"));
  };
}

function mpShowJoin() {
  if (typeof Peer === "undefined") { toast(t("mpNoLib")); return; }
  var body = mountPanel("mpJoin");
  body.innerHTML =
    '<div class="mp-row"><input class="text-input" id="mp-name" maxlength="16" placeholder="' +
      esc(t("mpYourName")) + '"></div>' +
    '<div class="mp-row"><input class="num-input" id="mp-code" maxlength="4" placeholder="' +
      esc(t("mpEnterCode")) + '"></div>' +
    '<div class="mp-row"><button class="btn" id="mp-go" type="button">' +
      esc(t("mpJoinGo")) + "</button></div>";
  document.getElementById("mp-go").onclick = function () {
    mpJoin(mpVal("mp-code"), mpVal("mp-name"));
  };
}

function mpTeardown() {
  mpStopMirror();
  mpStopWatch();
  try { if (MP.conn) MP.conn.close(); } catch (e) {}
  for (var id in MP.conns) { try { MP.conns[id].close(); } catch (e) {} }
  try { if (MP.peer) MP.peer.destroy(); } catch (e) {}
  mpResetState();
}

function mpLeave() {
  mpTeardown();
  showView(renderMenu);
}

function mpCreate(name) {
  if (typeof Peer === "undefined") { toast(t("mpNoLib")); return; }
  mpTeardown();
  MP.selfName = mpDefaultName(name);
  var tries = 0;

  function attempt() {
    var code = String(ri(1000, 9999));
    var peer = new Peer("kociks-arcade-" + code, { config: MP_ICE });
    peer.on("open", function (id) {
      MP.peer = peer;
      MP.isHost = true;
      MP.roomCode = code;
      MP.selfId = id;
      MP.players = [{ id: id, name: MP.selfName, status: "lobby" }];
      mpStartMirror();
      toast("Room " + code + " ready - share the code!");
      showView(renderRoom);
    });
    peer.on("connection", function (conn) {
      MP.conns[conn.peer] = conn;
      conn.on("data", function (m) { mpHostData(conn, m); });
      conn.on("close", function () { mpHostRemove(conn.peer, false); });
      conn.on("error", function () { mpHostRemove(conn.peer, false); });
    });
    peer.on("disconnected", function () { try { peer.reconnect(); } catch (e) {} });
    peer.on("error", function (err) {
      if (typeof console !== "undefined" && console.warn) console.warn("[mp] host error:", err && err.type);
      if (err && err.type === "unavailable-id") {
        tries++;
        if (tries < 8) { try { peer.destroy(); } catch (e) {} attempt(); }
        else toast(t("mpNoNet", { e: "id-taken" }));
        return;
      }
      toast(t("mpNoNet", { e: (err && err.type) || "?" }));
    });
  }
  attempt();
}

function mpJoin(code, name) {
  if (typeof Peer === "undefined") { toast(t("mpNoLib")); return; }
  code = String(code || "").replace(/\D/g, "");
  if (code.length !== 4) { toast(t("mpEnterCode")); return; }
  mpTeardown();
  MP.selfName = mpDefaultName(name);
  var peer = new Peer({ config: MP_ICE });
  MP.peer = peer;
  var settled = false;
  var timer = setTimeout(function () {
    if (settled) return;
    settled = true;
    toast(t("mpNotFound"));
    mpTeardown();
  }, 20000);
  setTimeout(function () {
    if (settled) return;
    toast(t("mpSlowNet"));
  }, 8000);

  peer.on("open", function (id) {
    MP.selfId = id;
    var conn = peer.connect("kociks-arcade-" + code, { reliable: true });
    if (!conn) { if (!settled) { settled = true; clearTimeout(timer); toast(t("mpNotFound")); } return; }
    conn.on("open", function () {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      MP.conn = conn;
      conn.on("data", function (m) { mpClientOnData(m); });
      conn.on("close", function () {
        if (MP.roomCode) { toast(t("mpLost")); mpTeardown(); showView(renderMenu); }
      });
      conn.on("error", function () {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          toast(t("mpNotFound"));
          mpTeardown();
        } else {
          toast(t("mpLost"));
          mpTeardown();
          showView(renderMenu);
        }
      });
      conn.send({ t: "hello", name: MP.selfName });
      if (typeof console !== "undefined" && console.log) console.log("[mp] datachannel open, id=" + MP.selfId);
      mpStartMirror();
      showView(renderRoom);
    });
  });
  peer.on("disconnected", function () { try { peer.reconnect(); } catch (e) {} });
  peer.on("error", function (err) {
    if (typeof console !== "undefined" && console.warn) console.warn("[mp] joiner error:", err && err.type);
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    var et = (err && err.type) || "?";
    if (et === "peer-unavailable") toast(t("mpNotFound"));
    else toast(t("mpNoNet", { e: et }));
    mpTeardown();
  });
}

/* ============================================================
   HOST logic
   ============================================================ */
function mpHostApplyStatus(id, s) {
  for (var i = 0; i < MP.players.length; i++) {
    if (MP.players[i].id === id) MP.players[i].status = s;
  }
  mpHostLobby();
}

function mpHostLobby() {
  mpBroadcast({ t: "lobby", players: MP.players, code: MP.roomCode });
  if (currentView === renderRoom) renderRoom();
  else if (currentView === renderMenu) renderMenu();
}

function mpHostDropQueue(id) {
  for (var g in MP.q) {
    var arr = [];
    for (var i = 0; i < MP.q[g].length; i++) {
      if (MP.q[g][i] !== id) arr.push(MP.q[g][i]);
    }
    MP.q[g] = arr;
  }
}

function mpHostEndMatch(match) {
  if (!match) return;
  if (match.timer) { clearInterval(match.timer); match.timer = 0; }
  delete MP.matches[match.a];
  delete MP.matches[match.b];
  mpHostDropQueue(match.a);
  mpHostDropQueue(match.b);
}

function mpHostData(conn, m) {
  if (!m || !m.t) return;
  var id = conn.peer;

  if (m.t === "hello") {
    if (mpPlayersFull()) { try { conn.send({ t: "kick" }); } catch (e) {} return; }
    var nm = mpDefaultName(m.name);
    MP.players.push({ id: id, name: nm, status: "lobby" });
    mpHostLobby();
    try { conn.send({ t: "lobby", players: MP.players, code: MP.roomCode }); } catch (e) {}
    mpBroadcast({ t: "joined", n: nm }, id);
    if (typeof admOnJoin === "function") admOnJoin(id, nm);
    return;
  }
  if (m.t === "status") { mpHostApplyStatus(id, m.s); return; }
  if (m.t === "queue") { mpHostQueue(id, m.game); return; }
  if (m.t === "unqueue") {
    if (MP.q[m.game]) {
      var qq = [];
      for (var qi = 0; qi < MP.q[m.game].length; qi++) {
        if (MP.q[m.game][qi] !== id) qq.push(MP.q[m.game][qi]);
      }
      MP.q[m.game] = qq;
    }
    return;
  }
  if (m.t === "forfeit") {
    var fm = MP.matches[id];
    if (fm) {
      mpHostEndMatch(fm);
      var oth = fm.a === id ? fm.b : fm.a;
      mpDeliver(oth, { t: "opp_left" });
    }
    return;
  }
  if (m.t === "screen") {
    if (m.off) {
      MP.screens[id] = null;
      mpBroadcast({ t: "screen", off: true, from: id }, id);
    } else {
      MP.screens[id] = { title: m.title, html: m.html };
      mpBroadcast({ t: "screen", from: id, title: m.title, html: m.html }, id);
    }
    return;
  }
  if (m.t === "ttt" || m.t === "rps" || m.t === "gn" || m.t === "c4" ||
      m.t === "chess" || m.t === "chess_resign" || m.t === "mpg") {
    mpHostGame(id, m);
    return;
  }
}

function mpPlayersFull() {
  return MP.players.length >= 8;
}

function mpHostQueue(id, game) {
  if (game !== "ttt" && game !== "rps" && game !== "gn" && game !== "c4" && game !== "chess" &&
      !(typeof MPG !== "undefined" && MPG[game])) return;
  if (MP.matches[id]) return;
  if (typeof admIsBanned === "function" && admIsBanned(id)) return;   /* banned by the host */
  MP.q[game] = MP.q[game] || [];
  if (MP.q[game].indexOf(id) !== -1) return;
  MP.q[game].push(id);
  mpDeliver(id, { t: "waiting", game: game });
  if (MP.q[game].length >= 2) {
    var a = MP.q[game].shift();
    var b = MP.q[game].shift();
    if (game === "chess" && Math.random() < 0.5) { var swp = a; a = b; b = swp; }
    var match = { game: game, a: a, b: b, over: false };
    if (game === "ttt") {
      match.board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];
      match.turn = "X";
    }
    if (game === "c4") {
      match.board = [];
      for (var z = 0; z < 42; z++) match.board.push(" ");
      match.turn = "X";
    }
    if (game === "chess") match.chess = chessHostNew();
    if (game === "rps") { match.sa = 0; match.sb = 0; match.picks = {}; }
    if (game === "gn") {
      match.secret = ri(1, 100);
      match.rem = {};
      match.rem[a] = 5;
      match.rem[b] = 5;
    }
    MP.matches[a] = match;
    MP.matches[b] = match;
    mpHostApplyStatus(a, "playing");
    mpHostApplyStatus(b, "playing");
    var roleA = (game === "ttt" || game === "c4") ? "X" : (game === "chess" ? "W" : "A");
    var roleB = (game === "ttt" || game === "c4") ? "O" : (game === "chess" ? "B" : "B");
    mpDeliver(a, { t: "paired", game: game, role: roleA, opp: mpName(b), oppId: b });
    mpDeliver(b, { t: "paired", game: game, role: roleB, opp: mpName(a), oppId: a });
    if (typeof MPG !== "undefined" && MPG[game]) MPG[game].start(match);
    if (game === "chess") {
      var cst = chessHostPayload(match.chess);
      cst.t = "chess_state";
      mpDeliver(a, cst);
      mpDeliver(b, cst);
    }
    if (game === "ttt" || game === "c4") {
      var st = { t: game === "ttt" ? "ttt_state" : "c4_state",
                 board: match.board, turn: match.turn };
      mpDeliver(a, st);
      mpDeliver(b, st);
    }
    if (game === "gn") {
      mpDeliver(a, { t: "gn_start", left: 5 });
      mpDeliver(b, { t: "gn_start", left: 5 });
    }
  }
}

function mpHostGame(id, m) {
  var match = MP.matches[id];
  if (!match || match.over) return;

  if (m.t === "ttt") {
    if (match.turn !== (match.a === id ? "X" : "O")) return;
    var i = m.i;
    if (typeof i !== "number" || i < 0 || i > 8) return;
    if (match.board[i] !== " ") return;
    match.board[i] = match.turn;
    var r = checkTTT(match.board);
    if (r === "X" || r === "O" || r === "tie") {
      match.over = true;
      var winner = r === "X" ? match.a : (r === "O" ? match.b : null);
      var over = { t: "ttt_over", board: match.board, result: r, winner: winner };
      mpDeliver(match.a, over);
      mpDeliver(match.b, over);
      mpHostEndMatch(match);
      return;
    }
    match.turn = match.turn === "X" ? "O" : "X";
    var st2 = { t: "ttt_state", board: match.board, turn: match.turn };
    mpDeliver(match.a, st2);
    mpDeliver(match.b, st2);
    return;
  }

  if (m.t === "mpg") {
    if (typeof MPG !== "undefined" && MPG[match.game]) MPG[match.game].onMsg(match, id, m);
    return;
  }

  if (m.t === "chess" || m.t === "chess_resign") {
    if (match.game !== "chess" || !match.chess) return;
    var cres;
    if (m.t === "chess_resign") {
      cres = { over: true, result: "resign", winner: match.a === id ? match.b : match.a };
    } else {
      if (typeof m.f !== "number" || typeof m.to !== "number") return;
      cres = chessHostMove(match, id, m);
      if (!cres) return;
    }
    var cpay = chessHostPayload(match.chess);
    if (cres.over) {
      match.over = true;
      cpay.t = "chess_over";
      cpay.result = cres.result;
      cpay.winner = cres.winner;
      mpDeliver(match.a, cpay);
      mpDeliver(match.b, cpay);
      mpHostEndMatch(match);
    } else {
      cpay.t = "chess_state";
      mpDeliver(match.a, cpay);
      mpDeliver(match.b, cpay);
    }
    return;
  }

  if (m.t === "c4") {
    if (match.turn !== (match.a === id ? "X" : "O")) return;
    var col4 = m.col;
    if (typeof col4 !== "number" || col4 < 0 || col4 > 6) return;
    var row4 = c4Drop(match.board, col4);
    if (row4 < 0) return;
    match.board[row4 * 7 + col4] = match.turn;
    var res4 = c4Result(match.board);
    if (res4 === "X" || res4 === "O" || res4 === "tie") {
      match.over = true;
      var winner4 = res4 === "X" ? match.a : (res4 === "O" ? match.b : null);
      var over4 = { t: "c4_over", board: match.board, result: res4, winner: winner4 };
      mpDeliver(match.a, over4);
      mpDeliver(match.b, over4);
      mpHostEndMatch(match);
      return;
    }
    match.turn = match.turn === "X" ? "O" : "X";
    var st4 = { t: "c4_state", board: match.board, turn: match.turn };
    mpDeliver(match.a, st4);
    mpDeliver(match.b, st4);
    return;
  }

  if (m.t === "rps") {
    var mv = m.m;
    if (mv !== "r" && mv !== "p" && mv !== "s") return;
    match.picks[id] = mv;
    if (!match.picks[match.a] || !match.picks[match.b]) return;
    var am = match.picks[match.a], bm = match.picks[match.b];
    match.picks = {};
    var w = mpRpsWinner(am, bm);
    if (w === 1) match.sa++;
    else if (w === 2) match.sb++;
    var round = { t: "rps_round", am: am, bm: bm, sa: match.sa, sb: match.sb, w: w };
    mpDeliver(match.a, round);
    mpDeliver(match.b, round);
    if (match.sa >= 3 || match.sb >= 3) {
      match.over = true;
      var winId = match.sa >= 3 ? match.a : match.b;
      var ov = { t: "rps_over", winner: winId };
      mpDeliver(match.a, ov);
      mpDeliver(match.b, ov);
      mpHostEndMatch(match);
    }
    return;
  }

  if (m.t === "gn") {
    if (match.rem[id] <= 0) return;
    var n = m.n;
    if (typeof n !== "number" || n < 1 || n > 100) return;
    match.rem[id]--;
    var other = match.a === id ? match.b : match.a;
    var res = n < match.secret ? "low" : (n > match.secret ? "high" : "win");
    if (res === "win") {
      match.over = true;
      var ov2 = { t: "gn_over", winner: id, secret: match.secret };
      mpDeliver(match.a, ov2);
      mpDeliver(match.b, ov2);
      mpHostEndMatch(match);
      return;
    }
    mpDeliver(id, { t: "gn_fb", n: n, res: res, left: match.rem[id] });
    mpDeliver(other, { t: "gn_opp", left: match.rem[id] });
    if (match.rem[match.a] <= 0 && match.rem[match.b] <= 0) {
      match.over = true;
      var ov3 = { t: "gn_over", winner: null, secret: match.secret };
      mpDeliver(match.a, ov3);
      mpDeliver(match.b, ov3);
      mpHostEndMatch(match);
    }
    return;
  }
}

function mpRpsWinner(a, b) {
  if (a === b) return 0;
  if ((a === "r" && b === "s") || (a === "p" && b === "r") || (a === "s" && b === "p")) return 1;
  return 2;
}

/* ============================================================
   CLIENT message handling
   ============================================================ */
function mpClientOnData(m) {
  if (!m || !m.t) return;

  if (m.t === "adm") { if (typeof admApplyCmd === "function") admApplyCmd(m); return; }
  if (m.t === "lobby") {
    MP.players = m.players || [];
    MP.roomCode = m.code || MP.roomCode;
    if (currentView === renderRoom) renderRoom();
    else if (currentView === renderMenu) renderMenu();
    return;
  }
  if (m.t === "joined") { toast(t("mpJoined", { n: m.n })); return; }
  if (m.t === "kick") {
    toast(t("mpKicked"));
    mpTeardown();
    showView(renderMenu);
    return;
  }
  if (m.t === "bye") {
    toast(t("mpHostLeft"));
    mpTeardown();
    showView(renderMenu);
    return;
  }
  if (m.t === "waiting") {
    MP.queueGame = m.game;
    showView(renderWaiting);
    return;
  }
  if (m.t === "paired") {
    MP.queueGame = null;
    MP.match = {
      game: m.game, role: m.role, opp: m.opp, oppId: m.oppId,
      board: null, turn: null, over: false, myLeft: 5, oppLeft: 5,
      pending: false, sa: 0, sb: 0
    };
    if (m.game === "ttt") showView(viewMPTTT);
    else if (m.game === "c4") showView(viewMPC4);
    else if (m.game === "chess") showView(viewMPChess);
    else if (typeof MPG !== "undefined" && MPG[m.game]) showView(MPG[m.game].view);
    else if (m.game === "rps") showView(viewMPRPS);
    else showView(viewMPGuess);
    mpWireForfeit();
    return;
  }
  if (m.t === "opp_left") {
    toast(t("mpOppLeft"));
    MP.match = null;
    MP.onGame = null;
    showView(renderRoom);
    return;
  }
  if (m.t === "screen") {
    if (m.from === MP.selfId) return;
    if (m.off) {
      MP.screens[m.from] = null;
      if (MP.watch === m.from) mpWatchPaint(null);
    } else {
      MP.screens[m.from] = { title: m.title, html: m.html };
      if (MP.watch === m.from) mpWatchPaint(MP.screens[m.from]);
    }
    return;
  }
  mpGameUpdate(m);
}

function mpGameUpdate(m) {
  if (MP.onGame) MP.onGame(m);
}

/* ============================================================
   VIEWS: waiting + lobby
   ============================================================ */
function mpCancelQueue() {
  if (MP.queueGame) {
    mpSendMsg({ t: "unqueue", game: MP.queueGame });
    MP.queueGame = null;
  }
  showView(renderRoom);
}

function renderWaiting() {
  var body = mountPanel("mpMatchmaking");
  body.innerHTML =
    '<p class="hint">' + esc(t("mpWaiting")) + "</p>" +
    '<div class="mp-row"><button class="btn ghost" id="mp-cancel" type="button">' +
      esc(t("mpLeave")) + "</button></div>";
  document.getElementById("mp-cancel").onclick = mpCancelQueue;
  var back = document.getElementById("back-btn");
  if (back) back.onclick = mpCancelQueue;
}

function renderRoom() {
  var body = mountPanel("mpRoomLobby");
  var h = '<div class="room-bar">' +
    '<div class="hint">' + esc(t("mpRoomCode")) + "</div>" +
    '<div class="room-code" id="mp-code-el">' + esc(MP.roomCode || "...") + "</div>" +
    '<div class="room-hint">' + esc(t("mpCopyCode")) + "</div>" +
    '<div class="room-hint">' + esc(t("mpPlayers")) + ": " +
      (MP.players.length ? String(MP.players.length) : esc(t("mpConnecting"))) +
    "</div></div>";

  h += '<div class="lobby">';
  if (!MP.players.length) {
    h += '<div class="lobby-row"><span class="lr-status">' + esc(t("mpConnecting")) + "</span></div>";
  }
  for (var i = 0; i < MP.players.length; i++) {
    var p = MP.players[i];
    var isSelf = p.id === MP.selfId;
    h += '<div class="lobby-row" data-p="' + esc(p.id) + '">' +
      '<span class="lr-name' + (isSelf ? " lr-you" : "") + '">' + esc(p.name) +
        (isSelf ? (MP.isHost ? " (host)" : " (you)") : "") + "</span>" +
      '<span class="lr-status">' +
        (p.status === "playing" ? esc(t("mpInGame")) : esc(t("mpLobby"))) +
        (p.status === "playing" && MP.screens[p.id] && MP.screens[p.id].title
          ? " - " + esc(MP.screens[p.id].title) : "") +
      "</span>";
    if (p.status === "playing" && !isSelf) {
      h += '<button class="btn ghost" type="button" data-watch="' + esc(p.id) + '">' +
        esc(t("mpWatch")) + "</button>";
    }
    if (MP.isHost && !isSelf) {
      h += '<button class="btn" type="button" data-kick="' + esc(p.id) + '">' +
        esc(t("mpKick")) + "</button>";
    }
    h += "</div>";
  }
  h += "</div>";

  h += '<div class="mp-row"><button class="btn ghost" id="mp-leave-btn" type="button">' +
    esc(t("mpLeave")) + "</button></div>";
  h += '<div class="hint">' + esc(t("mpHint")) + "</div>";
  body.innerHTML = h;

  var codeEl = document.getElementById("mp-code-el");
  if (codeEl) codeEl.onclick = mpCopyCode;
  var leaveB = document.getElementById("mp-leave-btn");
  if (leaveB) leaveB.onclick = mpLeave;

  var watchBtns = body.querySelectorAll ? body.querySelectorAll("[data-watch]") : [];
  for (var w = 0; w < watchBtns.length; w++) {
    (function (b) {
      b.onclick = function () { mpWatch(b.getAttribute("data-watch")); };
    })(watchBtns[w]);
  }
  var kickBtns = body.querySelectorAll ? body.querySelectorAll("[data-kick]") : [];
  for (var k = 0; k < kickBtns.length; k++) {
    (function (b) {
      b.onclick = function () { mpHostRemove(b.getAttribute("data-kick"), true); };
    })(kickBtns[k]);
  }
}

function mpCopyCode() {
  var code = MP.roomCode;
  if (!code) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code);
      toast(t("mpCopied"));
      return;
    }
  } catch (e) {}
  try {
    var ta = document.createElement("textarea");
    ta.value = code;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    toast(t("mpCopied"));
  } catch (e2) {
    toast(code);
  }
}

function mpHostRemove(id, kicked) {
  if (id === MP.selfId) return;
  if (kicked && typeof admOnKick === "function") admOnKick(id);
  if (kicked) mpDeliver(id, { t: "kick" });
  delete MP.conns[id];
  var wasPlayer = false;
  var left = [];
  for (var i = 0; i < MP.players.length; i++) {
    if (MP.players[i].id === id) wasPlayer = true;
    else left.push(MP.players[i]);
  }
  if (!wasPlayer) return;
  MP.players = left;
  mpHostDropQueue(id);
  var match = MP.matches[id];
  if (match) {
    mpHostEndMatch(match);
    var other = match.a === id ? match.b : match.a;
    mpDeliver(other, { t: "opp_left" });
  }
  mpBroadcast({ t: "screen", off: true, from: id }, id);
  delete MP.screens[id];
  mpHostLobby();
}

/* ============================================================
   WATCH (screen mirror)
   ============================================================ */
function mpWatch(id) {
  MP.watch = id;
  var box = document.getElementById("watch-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "watch-box";
    box.className = "watch-box";
    box.innerHTML =
      '<div class="watch-head"><span id="watch-title"></span>' +
      '<button class="btn small" id="watch-stop" type="button">' +
      esc(t("mpStopWatch")) + "</button></div>" +
      '<div class="watch-body" id="watch-body"></div>';
    document.body.appendChild(box);
    document.getElementById("watch-stop").onclick = mpStopWatch;
  }
  box.className = "watch-box on";
  mpWatchPaint(MP.screens[id]);
}

function mpWatchPaint(scr) {
  var tt = document.getElementById("watch-title");
  var bd = document.getElementById("watch-body");
  if (!tt || !bd) return;
  if (!scr) {
    tt.textContent = t("mpWatching") + " " + mpName(MP.watch) + " " + t("mpBackLobby");
    return;
  }
  tt.textContent = t("mpWatching") + " " + mpName(MP.watch) +
    (scr.title ? " - " + scr.title : "");
  bd.innerHTML = scr.html;
}

function mpStopWatch() {
  MP.watch = null;
  var box = document.getElementById("watch-box");
  if (box) box.className = "watch-box";
}

/* ============================================================
   ROOM LINE + MENU ENTRIES (shown in the main menu)
   ============================================================ */
function mpRoomLine() {
  var ban = typeof admBanBanner === "function" ? admBanBanner() : "";
  if (typeof MP === "undefined" || !MP || !MP.inRoom()) return ban;
  return ban + '<div class="room-bar"><b>' + esc(t("mpRoomCode")) + ": " + esc(MP.roomCode) +
    "</b> &nbsp;-&nbsp; " + esc(t("mpPlayers")) + ": " + MP.players.length + "</div>";
}

function mpMenuExtras() {
  var lab = function (key, tag) {
    return '<div class="term-item" data-mp="' + tag + '" role="button" tabindex="0">' +
      '<span class="term-num">' + tag.toUpperCase() + ")</span>" +
      '<span class="term-label">' + esc(t(key)) + "</span>" +
      '<span class="lead" aria-hidden="true"></span></div>';
  };
  var adm = typeof admMenuExtras === "function" ? admMenuExtras() : "";
  if (typeof MP !== "undefined" && MP && MP.inRoom()) return lab("mpRoomLobby", "r") + adm;
  return lab("mpCreate", "c") + lab("mpJoin", "j") + adm;
}

/* ============================================================
   QUEUE (from the menu)
   ============================================================ */
function mpQueue(game) {
  if (!MP.inRoom()) { toast(t("mpNotInRoom")); return; }
  if (MP.match || MP.queueGame) return;
  MP.queueGame = game;
  mpSendMsg({ t: "queue", game: game });
  renderWaiting();
}

/* ============================================================
   GAME: Tic-Tac-Toe (multiplayer)
   ============================================================ */
function viewMPTTT() {
  var body = mountPanel("tttName");
  MP.onGame = function (m) {
    if (m.t === "ttt_state" && MP.match) {
      MP.match.board = m.board;
      MP.match.turn = m.turn;
      MP.match.over = false;
      paint();
    } else if (m.t === "ttt_over" && MP.match) {
      MP.match.board = m.board;
      MP.match.over = true;
      paint();
      var kind = m.winner === null ? "draw" : (m.winner === MP.selfId ? "win" : "lose");
      mpFinish(body, kind, 30);
    }
  };

  function myTurn() {
    var m = MP.match;
    return m && !m.over && m.board &&
      (m.role === "X" ? m.turn === "X" : m.turn === "O");
  }

  function paint() {
    var m = MP.match;
    if (!m || !m.board) return;
    var g = document.getElementById("mp-ttt");
    if (!g) { body.innerHTML = base(); g = document.getElementById("mp-ttt"); }
    var html = "", i;
    for (i = 0; i < 9; i++) {
      var v = m.board[i];
      var cls = v === "X" ? " x" : v === "O" ? " o" : "";
      html += '<button class="ttt-cell' + cls + '" type="button" data-i="' + i + '">' +
        (v === " " ? String(i + 1) : v) + "</button>";
    }
    g.innerHTML = html;
    var cells = g.getElementsByClassName("ttt-cell");
    for (i = 0; i < cells.length; i++) {
      (function (idx) {
        idx.onclick = function () {
          var mm = MP.match;
          if (!mm || mm.over || !myTurn()) return;
          if (mm.board[idx.getAttribute("data-i") | 0] !== " ") return;
          mpSendMsg({ t: "ttt", i: idx.getAttribute("data-i") | 0 });
        };
      })(cells[i]);
    }
    var msg = document.getElementById("mp-ttt-msg");
    if (msg) {
      if (m.over) msg.textContent = "";
      else if (myTurn()) msg.textContent = t("mpYourTurn");
      else msg.textContent = t("mpWaitTurn");
    }
  }

  function base() {
    var m = MP.match;
    return '<p class="hint">You are ' + esc(m ? m.role : "?") + " - vs " +
      esc(m ? m.opp : "?") + "</p>" +
      '<div class="ttt-grid" id="mp-ttt"></div>' +
      '<p class="hint" id="mp-ttt-msg"></p>' +
      '<div class="feed" id="g-feed"></div>';
  }

  if (MP.match && MP.match.board) { paint(); }
  else { body.innerHTML = base(); }
}

/* ============================================================
   GAME: Rock Paper Scissors (multiplayer, first to 3)
   ============================================================ */
function viewMPRPS() {
  var body = mountPanel("rpsName");
  var moves = { r: t("rpsRock"), p: t("rpsPaper"), s: t("rpsScissors") };

  body.innerHTML =
    '<p class="hint">' + esc(t("rpsRule")) + " - vs " + esc(MP.match ? MP.match.opp : "?") + "</p>" +
    '<div class="mp-score" id="mp-rps-score">0 : 0</div>' +
    '<div class="rps-row">' +
      '<button class="rps-btn" type="button" data-m="r">ROCK</button>' +
      '<button class="rps-btn" type="button" data-m="p">PAPER</button>' +
      '<button class="rps-btn" type="button" data-m="s">SCISSORS</button>' +
    "</div>" +
    '<div class="feed" id="g-feed"></div>';

  var btns = body.getElementsByClassName("rps-btn");
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.onclick = function () {
        var m = MP.match;
        if (!m || m.over || m.pending) return;
        m.pending = true;
        var k;
        for (k = 0; k < btns.length; k++) btns[k].disabled = true;
        mpSendMsg({ t: "rps", m: b.getAttribute("data-m") });
      };
    })(btns[i]);
  }

  MP.onGame = function (m) {
    if (m.t === "rps_round" && MP.match) {
      MP.match.sa = m.sa;
      MP.match.sb = m.sb;
      MP.match.pending = false;
      var sc = document.getElementById("mp-rps-score");
      if (sc) sc.textContent = m.sa + " : " + m.sb;
      var line;
      if (m.w === 0) line = t("rpsTie");
      else if ((m.w === 1) === (MP.match.role === "A")) line = t("rpsRoundYou");
      else line = t("rpsRoundCpu");
      feedLine(body, t("rpsYouPlayed", { a: moves[m.am], b: moves[m.bm] }), "");
      feedLine(body, line, m.w === 0 ? "" : ((m.w === 1) === (MP.match.role === "A") ? "good" : "bad"));
      var k;
      for (k = 0; k < btns.length; k++) btns[k].disabled = false;
    } else if (m.t === "rps_over" && MP.match) {
      MP.match.over = true;
      var kind = m.winner === MP.selfId ? "win" : "lose";
      mpFinish(body, kind, 40);
    }
  };
}

/* ============================================================
   GAME: Guess the Number (multiplayer race, 5 tries)
   ============================================================ */
function viewMPGuess() {
  var body = mountPanel("guessName");
  body.innerHTML =
    '<p class="hint">' + esc(t("mpGuessRule")) + " - vs " +
      esc(MP.match ? MP.match.opp : "?") + "</p>" +
    '<div class="mp-row">' +
      '<input class="num-input" id="mp-gn-in" type="number" min="1" max="100" placeholder="' +
        esc(t("guessInPh")) + '">' +
      '<button class="btn" id="mp-gn-go" type="button">' + esc(t("guessBtn")) + "</button>" +
    "</div>" +
    '<p class="hint" id="mp-gn-left"></p>' +
    '<div class="feed" id="g-feed"></div>';

  var inp = document.getElementById("mp-gn-in");
  var go = document.getElementById("mp-gn-go");
  function send() {
    var m = MP.match;
    if (!m || m.over) return;
    var v = parseInt(inp.value, 10);
    if (isNaN(v) || v < 1 || v > 100) { feedLine(body, t("guessRange", { a: 1, b: 100 }), "bad"); return; }
    go.disabled = true;
    mpSendMsg({ t: "gn", n: v });
    inp.value = "";
  }
  go.onclick = send;
  inp.onkeydown = function (e) {
    e = e || window.event;
    if (e.keyCode === 13) send();
  };
  function updLeft() {
    var el = document.getElementById("mp-gn-left");
    if (el && MP.match) el.textContent = t("attemptLbl") + ": " + MP.match.myLeft + "/5";
  }
  updLeft();

  MP.onGame = function (m) {
    if (m.t === "gn_start" && MP.match) {
      MP.match.myLeft = m.left;
      MP.match.oppLeft = m.left;
      updLeft();
    } else if (m.t === "gn_fb" && MP.match) {
      MP.match.myLeft = m.left;
      updLeft();
      if (m.res === "low") feedLine(body, t("guessLow"), "bad");
      else feedLine(body, t("guessHigh"), "bad");
      go.disabled = false;
      inp.focus();
    } else if (m.t === "gn_opp" && MP.match) {
      MP.match.oppLeft = m.left;
      feedLine(body, t("mpOppGuess", { n: m.left }), "");
    } else if (m.t === "gn_over" && MP.match) {
      MP.match.over = true;
      go.disabled = true;
      feedLine(body, t("guessWin", { n: m.secret }), m.winner === MP.selfId ? "good" : "");
      var kind = m.winner === null ? "draw" : (m.winner === MP.selfId ? "win" : "lose");
      mpFinish(body, kind, 50);
    }
  };
}

/* ============================================================
   shared: finish screen + back to lobby
   ============================================================ */
function mpFinish(body, kind, prize) {
  MP.onGame = null;
  if (kind === "win") {
    var p = award(prize);
    feedLine(body, t("mpYouWin"), "good");
    feedLine(body, t("prizeWon", { n: p }), "gold");
    prizeToast(p);
    updateHUD();
  } else if (kind === "lose") {
    feedLine(body, t("mpOppWins"), "bad");
  } else {
    feedLine(body, t("mpDraw"), "");
  }
  var r = document.createElement("div");
  r.className = "row";
  var b = document.createElement("button");
  b.className = "btn";
  b.type = "button";
  b.textContent = t("mpRoomLobby");
  b.onclick = function () {
    MP.match = null;
    showView(renderRoom);
  };
  r.appendChild(b);
  body.appendChild(r);
  var back = document.getElementById("back-btn");
  if (back) back.onclick = function () {
    mpSendMsg({ t: "forfeit" });
    MP.match = null;
    showView(renderRoom);
  };
}

/* back button inside a live match = forfeit */
function mpWireForfeit() {
  var back = document.getElementById("back-btn");
  if (!back) return;
  var orig = back.onclick;
  back.onclick = function () {
    if (MP.match && !MP.match.over) mpSendMsg({ t: "forfeit" });
    MP.match = null;
    MP.onGame = null;
    MP.queueGame = null;
    if (orig) orig();
    else showView(renderRoom);
  };
}

/* re-render the initial menu now that mp.js is loaded */
try {
  if (typeof app !== "undefined" && app &&
      typeof currentView !== "undefined" && currentView === renderMenu) {
    renderMenu();
  }
} catch (e) {}

/* ==== mpgames.js ==== */
/* ============================================================
   kocik's arcade - MULTIPLAYER GAMES (plugs into mp.js)
   Pong, Penalty Shootout, Matchsticks (21), Blackjack duel.

   Every game is host-authoritative. A game is a MPG entry:
     MPG.id = { start(match), onMsg(match, id, m), view: fn }
   mp.js pairs 2 players, calls start(), forwards {t:"mpg"} messages
   to onMsg(), and shows `view` on both screens.
   Host -> clients : {t:"mpg_s", ...state}   {t:"mpg_o", winner, ...}
   Client -> host  : {t:"mpg", ...action}
   ============================================================ */

var MPG = {};

function mpgSend(match, o) {
  o.t = "mpg_s";
  mpDeliver(match.a, o);
  mpDeliver(match.b, o);
}
function mpgOver(match, winner, extra) {
  if (match.timer) { clearInterval(match.timer); match.timer = 0; }
  match.over = true;
  var o = extra || {};
  o.t = "mpg_o";
  o.winner = winner;
  mpDeliver(match.a, o);
  mpDeliver(match.b, o);
  mpHostEndMatch(match);
}
function mpgKind(winner) {
  return winner === null ? "draw" : (winner === MP.selfId ? "win" : "lose");
}
function mpgOther(match, id) { return match.a === id ? match.b : match.a; }

/* ============================================================
   MATCHSTICKS (21) - take 1-3, last stick wins
   ============================================================ */
MPG.nim = {
  start: function (match) {
    match.s = { left: 21, turn: match.a };
    mpgSend(match, { left: 21, turn: match.a, last: null });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (s.turn !== id) return;
    var n = m.take;
    if (typeof n !== "number" || n < 1 || n > 3 || n > s.left) return;
    s.left -= n;
    if (s.left === 0) { mpgOver(match, id, { left: 0, last: { by: id, n: n } }); return; }
    s.turn = mpgOther(match, id);
    mpgSend(match, { left: s.left, turn: s.turn, last: { by: id, n: n } });
  },
  view: function () { viewMPNim(); }
};

function viewMPNim() {
  var body = mountPanel("nimName");
  var st = { left: 21, turn: null, over: false };
  body.innerHTML =
    '<p class="hint">' + esc(t("mpNimRule")) + " - vs " + esc(MP.match ? MP.match.opp : "?") + "</p>" +
    '<div class="mp-score" id="nim-line"></div>' +
    '<div class="nim-sticks" id="nim-sticks"></div>' +
    '<div class="mp-row">' +
      '<button class="btn" type="button" data-t="1">1</button>' +
      '<button class="btn" type="button" data-t="2">2</button>' +
      '<button class="btn" type="button" data-t="3">3</button>' +
    "</div>" +
    '<p class="hint" id="nim-msg"></p>' +
    '<div class="feed" id="g-feed"></div>';
  var btns = body.getElementsByClassName("btn");
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.onclick = function () {
        if (st.over || st.turn !== MP.selfId) return;
        mpSendMsg({ t: "mpg", take: parseInt(b.getAttribute("data-t"), 10) });
      };
    })(btns[i]);
  }
  function paint() {
    var l = document.getElementById("nim-line");
    if (l) l.textContent = t("nimLeft", { n: st.left });
    var s = document.getElementById("nim-sticks");
    if (s) { var x = "", k; for (k = 0; k < st.left; k++) x += "|"; s.textContent = x; }
    var mine = !st.over && st.turn === MP.selfId;
    for (var j = 0; j < btns.length; j++) {
      btns[j].disabled = !mine || parseInt(btns[j].getAttribute("data-t"), 10) > st.left;
    }
    var msg = document.getElementById("nim-msg");
    if (msg) msg.textContent = st.over ? "" : (mine ? t("mpYourTurn") : t("mpWaitTurn"));
  }
  function note(last) {
    if (!last) return;
    if (last.by === MP.selfId) feedLine(body, t("nimYou", { n: last.n, m: st.left }), "");
    else feedLine(body, t("mpNimOpp", { p: MP.match.opp, n: last.n, m: st.left }), "bad");
  }
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") { st.left = m.left; st.turn = m.turn; note(m.last); paint(); }
    else if (m.t === "mpg_o") {
      st.left = 0; st.over = true; note(m.last); paint();
      mpFinish(body, mpgKind(m.winner), 30);
    }
  };
  paint();
}

/* ============================================================
   PENALTY SHOOTOUT - 5 kicks each, both pick a corner at once
   ============================================================ */
MPG.pe = {
  start: function (match) {
    match.s = { round: 0, phase: 0, picks: {}, sa: 0, sb: 0 };
    mpgSend(match, { round: 0, phase: 0, sa: 0, sb: 0, ev: null });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    var d = m.d;
    if (typeof d !== "number" || d < 1 || d > 3 || s.picks[id]) return;
    s.picks[id] = d;
    if (!s.picks[match.a] || !s.picks[match.b]) return;
    var shooter = s.phase === 0 ? match.a : match.b;
    var keeper = mpgOther(match, shooter);
    var goal = s.picks[shooter] !== s.picks[keeper];
    var ev = { shooter: shooter, shot: s.picks[shooter], keep: s.picks[keeper], goal: goal };
    if (goal) { if (shooter === match.a) s.sa++; else s.sb++; }
    s.picks = {};
    if (s.phase === 0) s.phase = 1;
    else { s.phase = 0; s.round++; }
    if (s.round >= 5) {
      var w = s.sa > s.sb ? match.a : (s.sb > s.sa ? match.b : null);
      mpgOver(match, w, { sa: s.sa, sb: s.sb, ev: ev });
      return;
    }
    mpgSend(match, { round: s.round, phase: s.phase, sa: s.sa, sb: s.sb, ev: ev });
  },
  view: function () { viewMPPenalty(); }
};

function viewMPPenalty() {
  var body = mountPanel("peName");
  var isA = MP.match && MP.match.role === "A";
  var st = { round: 0, phase: 0, sa: 0, sb: 0, over: false, locked: false };
  var dirName = { 1: t("peL"), 2: t("peC"), 3: t("peR") };
  body.innerHTML =
    '<p class="hint">' + esc(t("peRule")) + " - vs " + esc(MP.match ? MP.match.opp : "?") + "</p>" +
    '<div class="mp-score" id="pe-line"></div>' +
    '<p class="hint" id="pe-role"></p>' +
    '<div class="mp-row">' +
      '<button class="btn" type="button" data-d="1">' + esc(t("peL")) + "</button>" +
      '<button class="btn" type="button" data-d="2">' + esc(t("peC")) + "</button>" +
      '<button class="btn" type="button" data-d="3">' + esc(t("peR")) + "</button>" +
    "</div>" +
    '<div class="feed" id="g-feed"></div>';
  var btns = body.getElementsByClassName("btn");
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.onclick = function () {
        if (st.over || st.locked) return;
        st.locked = true;
        paint();
        mpSendMsg({ t: "mpg", d: parseInt(b.getAttribute("data-d"), 10) });
      };
    })(btns[i]);
  }
  function paint() {
    var line = document.getElementById("pe-line");
    var me = isA ? st.sa : st.sb, op = isA ? st.sb : st.sa;
    if (line) line.textContent = t("peStatus", { a: me, b: op, r: Math.min(st.round + 1, 5) });
    var shooting = (st.phase === 0) === isA;
    var rl = document.getElementById("pe-role");
    if (rl) rl.textContent = st.over ? "" : (st.locked ? t("mpPenWait") : (shooting ? t("mpPenShoot") : t("mpPenKeep")));
    for (var j = 0; j < btns.length; j++) btns[j].disabled = st.over || st.locked;
  }
  function note(ev) {
    if (!ev) return;
    var mine = ev.shooter === MP.selfId;
    var who = mine ? t("bjYou") : MP.match.opp;
    var good = mine ? ev.goal : !ev.goal;
    feedLine(body, t("mpPenLine", { who: who, s: dirName[ev.shot], k: dirName[ev.keep],
      r: ev.goal ? t("peGoal") : t("peSaved") }), good ? "good" : "bad");
  }
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.round = m.round; st.phase = m.phase; st.sa = m.sa; st.sb = m.sb; st.locked = false;
      note(m.ev); paint();
    } else if (m.t === "mpg_o") {
      st.sa = m.sa; st.sb = m.sb; st.over = true; note(m.ev); paint();
      mpFinish(body, mpgKind(m.winner), 60);
    }
  };
  paint();
}

/* ============================================================
   PONG - host runs the physics, both send their paddle height
   ============================================================ */
var MPG_PONG = { W: 600, H: 300, PW: 10, PH: 60, BS: 10, TARGET: 5 };

function mpgPongReset(s, dir) {
  s.bx = MPG_PONG.W / 2; s.by = MPG_PONG.H / 2;
  s.vx = (dir || (Math.random() < 0.5 ? -1 : 1)) * 3;
  var vys = [-2, -1, 1, 2];
  s.vy = vys[Math.floor(Math.random() * 4)];
  s.freeze = 45;
}

MPG.pong = {
  start: function (match) {
    var s = { bx: 0, by: 0, vx: 0, vy: 0, ya: 120, yb: 120, sa: 0, sb: 0, freeze: 0, n: 0 };
    mpgPongReset(s);
    s.freeze = 90;
    match.s = s;
    var P = MPG_PONG;
    function pushState() {
      mpgSend(match, { bx: s.bx, by: s.by, ya: s.ya, yb: s.yb, sa: s.sa, sb: s.sb });
    }
    match.timer = setInterval(function () {
      if (match.over) { clearInterval(match.timer); return; }
      s.n++;
      if (s.freeze > 0) { s.freeze--; if (s.n % 2 === 0) pushState(); return; }
      s.bx += s.vx; s.by += s.vy;
      if (s.by <= P.BS / 2 || s.by >= P.H - P.BS / 2) {
        s.vy = -s.vy;
        s.by = Math.max(P.BS / 2, Math.min(P.H - P.BS / 2, s.by));
      }
      var hit;
      if (s.bx - P.BS / 2 <= P.PW && s.bx + P.BS / 2 >= 0 && s.vx < 0 &&
          s.by >= s.ya && s.by <= s.ya + P.PH) {
        s.vx = Math.abs(s.vx) + 0.2;
        hit = (s.by - s.ya) / P.PH - 0.5;
        s.vy = hit * 6;
      }
      if (s.bx + P.BS / 2 >= P.W - P.PW && s.bx - P.BS / 2 <= P.W && s.vx > 0 &&
          s.by >= s.yb && s.by <= s.yb + P.PH) {
        s.vx = -Math.abs(s.vx) - 0.2;
        hit = (s.by - s.yb) / P.PH - 0.5;
        s.vy = hit * 6;
      }
      var scored = false;
      if (s.bx < 0) { s.sb++; scored = true; mpgPongReset(s, 1); }
      else if (s.bx > P.W) { s.sa++; scored = true; mpgPongReset(s, -1); }
      if (scored) {
        if (s.sa >= P.TARGET || s.sb >= P.TARGET) {
          mpgOver(match, s.sa > s.sb ? match.a : match.b, { sa: s.sa, sb: s.sb });
          return;
        }
        pushState();
        return;
      }
      if (s.n % 2 === 0) pushState();
    }, 16);
  },
  onMsg: function (match, id, m) {
    var y = m.y;
    if (typeof y !== "number" || isNaN(y)) return;
    y = Math.max(0, Math.min(MPG_PONG.H - MPG_PONG.PH, y));
    if (id === match.a) match.s.ya = y; else match.s.yb = y;
  },
  view: function () { viewMPPong(); }
};

function viewMPPong() {
  var P = MPG_PONG;
  var body = mountPanel("pongName");
  var isA = MP.match && MP.match.role === "A";
  body.innerHTML =
    '<p class="hint">' + esc(t("mpPongRule")) + " - vs " + esc(MP.match ? MP.match.opp : "?") + "</p>" +
    '<div class="mp-score" id="mpg-pong-score">0 : 0</div>' +
    '<canvas id="mpg-pong" width="' + P.W + '" height="' + P.H +
      '" style="background:#0f0f0f;border:2px solid #333;border-radius:4px;display:block;margin:0 auto;max-width:100%;"></canvas>' +
    '<div class="feed" id="g-feed"></div>';
  var cv = document.getElementById("mpg-pong");
  var ctx = cv.getContext("2d");
  var S = { bx: P.W / 2, by: P.H / 2, ya: 120, yb: 120, sa: 0, sb: 0 };
  var myY = (P.H - P.PH) / 2, sent = -1, tick = 0, over = false, keys = {}, timer = 0;

  function kd(e) {
    keys[e.key] = true;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") { if (e.preventDefault) e.preventDefault(); }
  }
  function ku(e) { keys[e.key] = false; }
  document.addEventListener("keydown", kd);
  document.addEventListener("keyup", ku);
  function cleanup() {
    if (timer) { clearInterval(timer); timer = 0; }
    document.removeEventListener("keydown", kd);
    document.removeEventListener("keyup", ku);
  }
  function draw() {
    ctx.clearRect(0, 0, P.W, P.H);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = "#333";
    ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.moveTo(P.W / 2, 0); ctx.lineTo(P.W / 2, P.H); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillRect(0, isA ? myY : S.ya, P.PW, P.PH);
    ctx.fillRect(P.W - P.PW, isA ? S.yb : myY, P.PW, P.PH);
    ctx.beginPath(); ctx.arc(S.bx, S.by, P.BS / 2, 0, Math.PI * 2); ctx.fill();
  }
  function score() {
    var el = document.getElementById("mpg-pong-score");
    if (el) el.textContent = (isA ? S.sa : S.sb) + " : " + (isA ? S.sb : S.sa);
  }
  timer = setInterval(function () {
    if (!document.getElementById("mpg-pong")) { cleanup(); return; }
    if (over) return;
    if (keys.ArrowUp || keys.w || keys.W) myY -= 6;
    if (keys.ArrowDown || keys.s || keys.S) myY += 6;
    myY = Math.max(0, Math.min(P.H - P.PH, myY));
    tick++;
    if (myY !== sent && tick % 2 === 0) { sent = myY; mpSendMsg({ t: "mpg", y: myY }); }
    draw();
  }, 16);
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") { S = m; score(); }
    else if (m.t === "mpg_o") {
      over = true; S.sa = m.sa; S.sb = m.sb; score(); draw(); cleanup();
      mpFinish(body, mpgKind(m.winner), 50);
    }
  };
  draw();
}

/* ============================================================
   BLACKJACK DUEL - same dealer for both, best result wins
   ============================================================ */
function mpgDraw() {
  return { r: pick(BJ_RANKS), s: pick(["Hearts", "Diamonds", "Clubs", "Spades"]) };
}
function mpgBjRank(total, dealer) {
  if (total > 21) return 0;
  if (dealer > 21 || total > dealer) return 2;
  if (total === dealer) return 1;
  return 0;
}

MPG.bj = {
  start: function (match) {
    var s = { hand: {}, done: {}, dealer: [mpgDraw(), mpgDraw()] };
    s.hand[match.a] = [mpgDraw(), mpgDraw()];
    s.hand[match.b] = [mpgDraw(), mpgDraw()];
    s.done[match.a] = bjValue(s.hand[match.a]) >= 21;
    s.done[match.b] = bjValue(s.hand[match.b]) >= 21;
    match.s = s;
    MPG.bj.push(match);
    MPG.bj.maybeEnd(match);
  },
  push: function (match) {
    var s = match.s, ids = [match.a, match.b];
    for (var i = 0; i < 2; i++) {
      var me = ids[i], op = ids[1 - i];
      mpDeliver(me, { t: "mpg_s", mine: s.hand[me], myDone: s.done[me],
        oppN: s.hand[op].length, oppDone: s.done[op], up: s.dealer[1] });
    }
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (s.done[id]) return;
    if (m.act === "hit") {
      s.hand[id].push(mpgDraw());
      if (bjValue(s.hand[id]) >= 21) s.done[id] = true;
    } else if (m.act === "stand") {
      s.done[id] = true;
    } else return;
    MPG.bj.push(match);
    MPG.bj.maybeEnd(match);
  },
  maybeEnd: function (match) {
    var s = match.s;
    if (!s.done[match.a] || !s.done[match.b]) return;
    while (bjValue(s.dealer) < 17) s.dealer.push(mpgDraw());
    var dt = bjValue(s.dealer);
    var ta = bjValue(s.hand[match.a]), tb = bjValue(s.hand[match.b]);
    var ra = mpgBjRank(ta, dt), rb = mpgBjRank(tb, dt), w = null;
    if (ra > rb) w = match.a;
    else if (rb > ra) w = match.b;
    else if (ra === 2) { if (ta > tb) w = match.a; else if (tb > ta) w = match.b; }
    mpgOver(match, w, { a: s.hand[match.a], b: s.hand[match.b], dealer: s.dealer,
      ta: ta, tb: tb, td: dt, ra: ra, rb: rb });
  },
  view: function () { viewMPBlackjack(); }
};

function viewMPBlackjack() {
  var body = mountPanel("bjName");
  var isA = MP.match && MP.match.role === "A";
  var st = { mine: [], myDone: false, oppN: 2, oppDone: false, up: null, over: false };

  function cardHtml(c) {
    var red = c.s === "Hearts" || c.s === "Diamonds";
    return '<div class="bcard' + (red ? " red" : "") + '">' + c.r + SUIT_SYM[c.s] + "</div>";
  }
  function handHtml(h) {
    var x = "";
    for (var i = 0; i < h.length; i++) x += cardHtml(h[i]);
    return x;
  }
  function holes(n) {
    var x = "";
    for (var i = 0; i < n; i++) x += '<div class="bcard hole">?</div>';
    return x;
  }
  var resWord = ["mpBjLoseW", "mpBjPushW", "mpBjWinW"];
  function resText(total, rank) { return total > 21 ? t("mpBjBustW") : t(resWord[rank]); }

  function paint() {
    var h = '<p class="hint">' + esc(t("mpBjRule")) + " - vs " + esc(MP.match ? MP.match.opp : "?") + "</p>" +
      '<div class="bj-table">' +
      '<div class="bj-row-label">' + esc(t("bjDealer")) + "</div>" +
      '<div class="bj-hand">' + holes(1) + (st.up ? cardHtml(st.up) : "") + "</div>" +
      '<div class="bj-row-label">' + esc(MP.match.opp) + " (" + st.oppN + " " + esc(t("mpBjCards")) + ")" +
        (st.oppDone ? " - " + esc(t("mpBjDone")) : "") + "</div>" +
      '<div class="bj-hand">' + holes(st.oppN) + "</div>" +
      '<div class="bj-row-label">' + esc(t("bjYou")) + " (" + bjValue(st.mine) + ")</div>" +
      '<div class="bj-hand">' + handHtml(st.mine) + "</div>";
    if (!st.myDone) {
      h += '<div class="row">' +
        '<button class="btn" id="mpbj-hit" type="button">' + esc(t("bjHit")) + "</button>" +
        '<button class="btn alt" id="mpbj-stand" type="button">' + esc(t("bjStand")) + "</button></div>";
    } else {
      h += '<p class="hint">' + esc(t("mpBjWait")) + "</p>";
    }
    h += '<div class="feed" id="g-feed"></div></div>';
    body.innerHTML = h;
    var hit = document.getElementById("mpbj-hit"), stand = document.getElementById("mpbj-stand");
    if (hit) hit.onclick = function () { hit.disabled = true; mpSendMsg({ t: "mpg", act: "hit" }); };
    if (stand) stand.onclick = function () { stand.disabled = true; mpSendMsg({ t: "mpg", act: "stand" }); };
  }

  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.mine = m.mine; st.myDone = m.myDone; st.oppN = m.oppN; st.oppDone = m.oppDone; st.up = m.up;
      paint();
    } else if (m.t === "mpg_o") {
      st.over = true;
      var mine = isA ? m.a : m.b, theirs = isA ? m.b : m.a;
      var tm = isA ? m.ta : m.tb, tt = isA ? m.tb : m.ta;
      var rm = isA ? m.ra : m.rb, rt = isA ? m.rb : m.ra;
      body.innerHTML =
        '<div class="bj-table">' +
        '<div class="bj-row-label">' + esc(t("bjDealer")) + " (" + m.td + ")</div>" +
        '<div class="bj-hand">' + handHtml(m.dealer) + "</div>" +
        '<div class="bj-row-label">' + esc(MP.match.opp) + " (" + tt + ")</div>" +
        '<div class="bj-hand">' + handHtml(theirs) + "</div>" +
        '<div class="bj-row-label">' + esc(t("bjYou")) + " (" + tm + ")</div>" +
        '<div class="bj-hand">' + handHtml(mine) + "</div>" +
        '<div class="feed" id="g-feed"></div></div>';
      feedLine(body, t("bjYou") + ": " + tm + " - " + resText(tm, rm), rm === 2 ? "good" : (rm === 1 ? "" : "bad"));
      feedLine(body, MP.match.opp + ": " + tt + " - " + resText(tt, rt), "");
      mpFinish(body, mpgKind(m.winner), 40);
    }
  };
  paint();
}

/* ============================================================
   SCORE DUEL - every other game, played side by side
   Both players get the SAME start (100 points, no shop items), play the
   same game for MPD.secs seconds, the one who gained more points wins.
   Real points + items are saved first and restored afterwards, so a duel
   can never break (or farm) your real balance.
   ============================================================ */
var MPD = { secs: 90, lock: false, active: null, bar: null, tm: 0, baseline: 100 };

/* stray timers of a finished game must not touch real points */
(function () {
  var _credit = credit, _spend = spend;
  credit = function (n) { if (MPD.lock) return; _credit(n); };
  spend = function (n) { if (MPD.lock) return false; return _spend(n); };
  var _showView = showView;
  showView = function (fn) {
    if (MPD.lock && (fn === renderMenu || (typeof renderRoom !== "undefined" && fn === renderRoom))) MPD.lock = false;
    _showView(fn);
  };
})();

function mpdRestore() {
  var raw = null;
  try { raw = localStorage.getItem("kac_duel_backup"); } catch (e) {}
  if (!raw) return;
  try {
    var b = JSON.parse(raw);
    save.points = b.points; save.items = b.items || [];
    persist();
    updateHUD();
  } catch (e2) {}
  try { localStorage.removeItem("kac_duel_backup"); } catch (e3) {}
}
mpdRestore();   /* tab closed mid-duel last time -> give the real points back */

function mpdBegin() {
  try {
    localStorage.setItem("kac_duel_backup", JSON.stringify({ points: save.points, items: save.items }));
  } catch (e) {}
  MPD.snapshot = { points: save.points, items: save.items };
  save.points = MPD.baseline;
  save.items = [];
  updateHUD();
}
function mpdEnd() {
  var score = save.points - MPD.baseline;
  MPD.lock = true;
  save.points = MPD.snapshot.points;
  save.items = MPD.snapshot.items;
  persist();
  try { localStorage.removeItem("kac_duel_backup"); } catch (e) {}
  updateHUD();
  return score;
}
function mpdKillBar() {
  if (MPD.tm) { clearInterval(MPD.tm); MPD.tm = 0; }
  if (MPD.bar && MPD.bar.parentNode) MPD.bar.parentNode.removeChild(MPD.bar);
  MPD.bar = null;
}

function viewDuel(def) {
  var body = mountPanel(def.name);
  var opp = MP.match ? MP.match.opp : "?";
  var run = { started: false, over: false, left: 0, fn: currentView };
  body.innerHTML =
    '<p class="hint">' + esc(t("mpDuelIntro", { s: MPD.secs })) + " - vs " + esc(opp) + "</p>" +
    '<div class="mp-score" id="duel-cd">...</div>';
  var cd = 3;
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s" && m.go && !run.started) {
      run.started = true;
      var iv = setInterval(function () {
        var el = document.getElementById("duel-cd");
        if (!el || currentView !== run.fn) { clearInterval(iv); return; }
        if (cd > 0) { el.textContent = t("mpDuelGo", { n: cd }); cd--; return; }
        clearInterval(iv);
        launch();
      }, 800);
    } else if (m.t === "mpg_o") {
      result(m);
    }
  };

  function leave(sendForfeit) {
    if (run.over) return;
    run.over = true;
    mpdKillBar();
    if (run.started && run.launched) mpdEnd();
    if (sendForfeit && MP.match) mpSendMsg({ t: "forfeit" });
    MP.match = null;
    MP.onGame = null;
    MPD.active = null;
  }

  function launch() {
    run.launched = true;
    run.left = MPD.secs;
    mpdBegin();
    MPD.active = run;
    def.view();                       /* the normal solo game, same panel */
    var bar = document.createElement("div");
    bar.id = "duel-bar";
    bar.innerHTML = '<span id="duel-txt"></span> <button class="btn small" id="duel-ff" type="button">' +
      esc(t("mpDuelForfeit")) + "</button>";
    document.body.appendChild(bar);
    MPD.bar = bar;
    document.getElementById("duel-ff").onclick = function () {
      leave(true);
      showView(renderRoom);
    };
    var t0 = new Date().getTime();
    MPD.tm = setInterval(function () {
      if (run.over) { mpdKillBar(); return; }
      if (currentView !== run.fn) { leave(true); return; }   /* back button = forfeit */
      var left = MPD.secs - Math.floor((new Date().getTime() - t0) / 1000);
      var txt = document.getElementById("duel-txt");
      if (txt) txt.textContent = t("mpDuelBar", { p: opp, s: Math.max(0, left), n: save.points - MPD.baseline });
      if (left <= 0) timeUp();
    }, 250);
  }

  function timeUp() {
    if (run.over) return;
    mpdKillBar();
    var score = mpdEnd();
    run.over = true;
    run.score = score;
    var b2 = mountPanel(def.name);
    b2.innerHTML = '<p class="hint">' + esc(t("mpDuelWait", { n: score, p: opp })) + "</p>" +
      '<div class="feed" id="g-feed"></div>';
    mpSendMsg({ t: "mpg", score: score });
  }

  function result(m) {
    if (!run.over) { leave(false); }            /* opponent finished first / left */
    var isA = MP.match && MP.match.role === "A";
    var mine = isA ? m.sa : m.sb, theirs = isA ? m.sb : m.sa;
    MPD.lock = false;                            /* the prize below is real */
    var b3 = mountPanel(def.name);
    b3.innerHTML = '<div class="feed" id="g-feed"></div>';
    if (!MP.match) MP.match = { game: "duel", role: isA ? "A" : "B", opp: opp };
    feedLine(b3, t("bjYou") + ": " + (mine === null ? "-" : mine), "");
    feedLine(b3, opp + ": " + (theirs === null ? "-" : theirs), "");
    mpFinish(b3, mpgKind(m.winner), 40);
    MPD.lock = true;
  }
}


/* ============================================================
   RUSSIAN ROULETTE - revolver UI, spin once per move, shot self / opp
   clean: click or BANG only
   ============================================================ */
MPG.rr = {
  start: function (match) {
    var chamber = Math.floor(Math.random() * 6);
    match.s = {
      chamber: chamber,
      pos: 0,
      turn: match.a,
      spun: false,
      alive: {}
    };
    match.s.alive[match.a] = true;
    match.s.alive[match.b] = true;
    mpgSend(match, { pos: 0, turn: match.a, spun: false, last: null });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (match.over) return;
    if (s.turn !== id) return;

    if (m.act === "spin") {
      if (s.spun) return; /* only one spin per move */
      s.chamber = Math.floor(Math.random() * 6);
      s.pos = 0;
      s.spun = true;
      mpgSend(match, { pos: s.pos, turn: s.turn, spun: true, last: { by: id, kind: "spin" } });
      return;
    }

    if (m.act !== "shot") return;
    var target = m.target; /* "self" or opponent id */
    if (target !== "self" && target !== match.a && target !== match.b) return;
    if (target !== "self" && target === id) target = "self";

    var victim = target === "self" ? id : target;
    var bang = (s.pos % 6) === s.chamber;

    if (bang) {
      s.alive[victim] = false;
      var winner = mpgOther(match, victim);
      mpgOver(match, winner, {
        pos: s.pos,
        spun: s.spun,
        last: { by: id, kind: "bang", target: victim }
      });
      return;
    }

    s.pos++;
    s.spun = false; /* next player's move may spin once */
    s.turn = mpgOther(match, id);
    mpgSend(match, {
      pos: s.pos,
      turn: s.turn,
      spun: false,
      last: { by: id, kind: "click", target: victim }
    });
  },
  view: function () { viewMPRR(); }
};

function viewMPRR() {
  var body = mountPanel("rrName");
  var oppName = MP.match ? MP.match.opp : "?";
  var st = { pos: 0, turn: null, over: false, spun: false, hammer: false };

  body.innerHTML =
    '<p class="hint">' + esc(t("rrRule")) + " - vs " + esc(oppName) + "</p>" +
    '<div class="mp-score" id="rr-line"></div>' +
    '<div class="rr-gun" id="rr-gun">' +
        '        <div class="rr-stage">' +
        '          <svg class="rr-svg" id="rr-rev" viewBox="0 0 520 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '            <defs>' +
        '              <linearGradient id="rrSteel" x1="0" y1="0" x2="0" y2="1">' +
        '                <stop offset="0%" stop-color="#c8c8c8"/>' +
        '                <stop offset="35%" stop-color="#7a7a7a"/>' +
        '                <stop offset="70%" stop-color="#3a3a3a"/>' +
        '                <stop offset="100%" stop-color="#1a1a1a"/>' +
        '              </linearGradient>' +
        '              <linearGradient id="rrSteelH" x1="0" y1="0" x2="1" y2="0">' +
        '                <stop offset="0%" stop-color="#9a9a9a"/>' +
        '                <stop offset="50%" stop-color="#555"/>' +
        '                <stop offset="100%" stop-color="#2a2a2a"/>' +
        '              </linearGradient>' +
        '              <linearGradient id="rrWood" x1="0" y1="0" x2="1" y2="1">' +
        '                <stop offset="0%" stop-color="#8b5a2b"/>' +
        '                <stop offset="40%" stop-color="#5c3a1e"/>' +
        '                <stop offset="100%" stop-color="#2a1608"/>' +
        '              </linearGradient>' +
        '              <radialGradient id="rrCylGrad" cx="40%" cy="35%" r="65%">' +
        '                <stop offset="0%" stop-color="#8a8a8a"/>' +
        '                <stop offset="55%" stop-color="#3d3d3d"/>' +
        '                <stop offset="100%" stop-color="#151515"/>' +
        '              </radialGradient>' +
        '              <filter id="rrShadow" x="-20%" y="-20%" width="140%" height="140%">' +
        '                <feDropShadow dx="3" dy="8" stdDeviation="6" flood-color="#000" flood-opacity="0.55"/>' +
        '              </filter>' +
        '            </defs>' +
        '            <g filter="url(#rrShadow)">' +
        '              <!-- grip -->' +
        '              <path d="M355 128' +
        '                       C358 128 362 130 368 138' +
        '                       L410 210' +
        '                       C414 218 412 228 402 232' +
        '                       L348 245' +
        '                       C338 248 328 242 324 230' +
        '                       L310 168' +
        '                       C308 155 318 140 335 132' +
        '                       Z" fill="url(#rrWood)" stroke="#1a0e06" stroke-width="2"/>' +
        '              <!-- grip checkering lines -->' +
        '              <path d="M340 150 L390 220 M348 148 L398 218 M356 146 L404 214' +
        '                       M335 160 L385 230 M345 165 L392 228" stroke="#3a2210" stroke-width="1" opacity="0.45"/>' +
        '              <circle cx="368" cy="188" r="6" fill="#888" stroke="#222" stroke-width="1"/>' +
        '              <line x1="363" y1="188" x2="373" y2="188" stroke="#222" stroke-width="1.5"/>' +
        '' +
        '              <!-- trigger guard -->' +
        '              <path d="M300 145' +
        '                       C300 145 298 175 312 188' +
        '                       C322 196 340 194 348 180' +
        '                       L348 155"' +
        '                    fill="none" stroke="url(#rrSteelH)" stroke-width="5" stroke-linecap="round"/>' +
        '' +
        '              <!-- trigger -->' +
        '              <g id="rr-trig">' +
        '                <path d="M318 148 L322 148 L326 175 C326 180 320 182 318 178 Z" fill="#555" stroke="#222" stroke-width="1"/>' +
        '              </g>' +
        '' +
        '              <!-- frame body -->' +
        '              <path d="M175 70' +
        '                       L300 70' +
        '                       C320 70 340 78 348 95' +
        '                       L355 125' +
        '                       L348 145' +
        '                       L300 155' +
        '                       L210 155' +
        '                       C190 155 175 140 175 120' +
        '                       Z" fill="url(#rrSteel)" stroke="#111" stroke-width="1.5"/>' +
        '              <!-- top strap -->' +
        '              <path d="M180 70 L295 70 C300 70 305 72 305 78 L180 78 Z" fill="#9a9a9a" opacity="0.5"/>' +
        '              <!-- side plate rivet -->' +
        '              <circle cx="250" cy="110" r="3" fill="#666" stroke="#222"/>' +
        '' +
        '              <!-- barrel -->' +
        '              <path d="M10 88' +
        '                       L175 88' +
        '                       L175 118' +
        '                       L18 118' +
        '                       C8 118 4 112 4 103' +
        '                       C4 94 8 88 10 88' +
        '                       Z" fill="url(#rrSteel)" stroke="#111" stroke-width="1.5"/>' +
        '              <!-- barrel rib -->' +
        '              <path d="M20 82 L160 82 L160 88 L20 88 Z" fill="#8a8a8a" stroke="#333" stroke-width="0.8"/>' +
        '              <!-- front sight -->' +
        '              <path d="M28 74 L34 74 L33 82 L29 82 Z" fill="#bbb" stroke="#333" stroke-width="0.6"/>' +
        '              <!-- muzzle hole -->' +
        '              <ellipse cx="10" cy="103" rx="6" ry="9" fill="#0a0a0a" stroke="#333" stroke-width="1"/>' +
        '              <ellipse cx="10" cy="103" rx="3.5" ry="5.5" fill="#000"/>' +
        '' +
        '              <!-- ejector rod housing under barrel -->' +
        '              <rect x="55" y="118" width="95" height="7" rx="2" fill="#4a4a4a" stroke="#222" stroke-width="0.8"/>' +
        '' +
        '              <!-- cylinder crane / window recess -->' +
        '              <circle cx="210" cy="112" r="42" fill="#0d0d0d" stroke="#2a2a2a" stroke-width="3"/>' +
        '              <circle cx="210" cy="112" r="42" fill="none" stroke="#555" stroke-width="1.5" opacity="0.6"/>' +
        '' +
        '              <!-- cylinder group (rotates) -->' +
        '              <g id="rr-cyl" transform="translate(210,112)">' +
        '                <circle r="36" fill="url(#rrCylGrad)" stroke="#111" stroke-width="2"/>' +
        '                <!-- flutes -->' +
        '                <g stroke="#111" stroke-width="1.2" opacity="0.5" fill="none">' +
        '                  <path d="M0 -36 Q8 -20 0 -8"/>' +
        '                  <path d="M31 -18 Q18 -12 8 -4"/>' +
        '                  <path d="M31 18 Q18 12 8 4"/>' +
        '                  <path d="M0 36 Q8 20 0 8"/>' +
        '                  <path d="M-31 18 Q-18 12 -8 4"/>' +
        '                  <path d="M-31 -18 Q-18 -12 -8 -4"/>' +
        '                </g>' +
        '                <!-- chambers -->' +
        '                <g id="rr-chambers">' +
        '                  <circle class="rr-ch" data-i="0" cx="0" cy="-22" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="1" cx="19" cy="-11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="2" cx="19" cy="11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="3" cx="0" cy="22" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="4" cx="-19" cy="11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                  <circle class="rr-ch" data-i="5" cx="-19" cy="-11" r="7" fill="#0a0a0a" stroke="#666" stroke-width="1.2"/>' +
        '                </g>' +
        '                <!-- center pin -->' +
        '                <circle r="5" fill="#bbb" stroke="#333" stroke-width="1"/>' +
        '                <circle r="2" fill="#555"/>' +
        '              </g>' +
        '' +
        '              <!-- hammer -->' +
        '              <g id="rr-hammer" transform="translate(318,78)">' +
        '                <path d="M0 8' +
        '                         L4 0' +
        '                         L12 -6' +
        '                         L16 -4' +
        '                         L14 4' +
        '                         L10 28' +
        '                         L2 30' +
        '                         L0 20' +
        '                         Z" fill="url(#rrSteel)" stroke="#111" stroke-width="1.2"/>' +
        '                <!-- spur -->' +
        '                <path d="M4 0 L10 -10 L16 -6 L12 -2 Z" fill="#aaa" stroke="#222" stroke-width="0.8"/>' +
        '              </g>' +
        '            </g>' +
        '' +
        '            <!-- muzzle flash (hidden by default) -->' +
        '            <g id="rr-flash" opacity="0" pointer-events="none">' +
        '              <ellipse cx="8" cy="103" rx="22" ry="16" fill="#fff6a0" opacity="0.95"/>' +
        '              <ellipse cx="8" cy="103" rx="12" ry="9" fill="#fff"/>' +
        '              <path d="M8 103 L-30 90" stroke="#ffd24a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
        '              <path d="M8 103 L-34 103" stroke="#ffe080" stroke-width="5" stroke-linecap="round" opacity="0.9"/>' +
        '              <path d="M8 103 L-30 116" stroke="#ffd24a" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
        '              <ellipse class="rr-smoke-svg" cx="-5" cy="95" rx="18" ry="12" fill="#bbb" opacity="0.35"/>' +
        '            </g>' +
        '          </svg>' +
        '        </div>' +
        '      </div>' +
    '<div class="mp-row rr-btns">' +
      '<button class="btn ghost" id="rr-spin" type="button">' + esc(t("rrSpin")) + "</button>" +
      '<button class="btn gold" id="rr-shot" type="button">' + esc(t("rrShot")) + "</button>" +
      '<button class="btn" id="rr-shot-opp" type="button">' + esc(t("rrShotOpp", { p: oppName })) + "</button>" +
    "</div>" +
    '<p class="hint" id="rr-msg"></p>' +
    '<div class="feed" id="g-feed"></div>';

  function paint() {
    var line = document.getElementById("rr-line");
    if (line) line.textContent = t("rrStatus", { n: st.pos, s: st.spun ? 1 : 0 });
    var cyl = document.getElementById("rr-cyl");
    if (cyl) {
      cyl.setAttribute("transform", "translate(210,112) rotate(" + (st.pos * 60) + ")");
      var ch = cyl.querySelectorAll(".rr-ch");
      for (var i = 0; i < ch.length; i++) {
        ch[i].setAttribute("fill", "#0a0a0a");
        ch[i].setAttribute("stroke", "#666");
      }
    }
    var hammer = document.getElementById("rr-hammer");
    if (hammer) {
      hammer.setAttribute("transform", st.hammer ? "translate(318,78) rotate(-42)" : "translate(318,78)");
    }
    var mine = !st.over && st.turn === MP.selfId;
    var spinB = document.getElementById("rr-spin");
    var shotB = document.getElementById("rr-shot");
    var oppB = document.getElementById("rr-shot-opp");
    if (spinB) spinB.disabled = !mine || st.spun;
    if (shotB) shotB.disabled = !mine;
    if (oppB) oppB.disabled = !mine;
    var msg = document.getElementById("rr-msg");
    if (msg) msg.textContent = st.over ? "" : (mine ? t("mpYourTurn") : t("mpWaitTurn"));
  }

  function flashBang() {
    var f = document.getElementById("rr-flash");
    var rev = document.getElementById("rr-rev");
    var ham = document.getElementById("rr-hammer");
    var trig = document.getElementById("rr-trig");
    if (f) {
      f.setAttribute("opacity", "1");
      setTimeout(function () { if (f) f.setAttribute("opacity", "0"); }, 320);
    }
    if (rev) {
      rev.classList.remove("recoil");
      void rev.offsetWidth;
      rev.classList.add("recoil");
      setTimeout(function () { if (rev) rev.classList.remove("recoil"); }, 360);
    }
    if (ham) {
      ham.setAttribute("transform", "translate(318,78) rotate(10)");
      setTimeout(function () { if (ham) ham.setAttribute("transform", "translate(318,78)"); }, 160);
    }
    if (trig) {
      trig.setAttribute("transform", "rotate(20 320 148)");
      setTimeout(function () { if (trig) trig.removeAttribute("transform"); }, 180);
    }
  }
  function animClick() {
    var ham = document.getElementById("rr-hammer");
    var trig = document.getElementById("rr-trig");
    if (ham) {
      ham.setAttribute("transform", "translate(318,78) rotate(10)");
      setTimeout(function () { if (ham) ham.setAttribute("transform", "translate(318,78)"); }, 160);
    }
    if (trig) {
      trig.setAttribute("transform", "rotate(18 320 148)");
      setTimeout(function () { if (trig) trig.removeAttribute("transform"); }, 160);
    }
  }
  function animSpin() {
    var cyl = document.getElementById("rr-cyl");
    var rev = document.getElementById("rr-rev");
    if (rev) {
      rev.classList.remove("spin-kick");
      void rev.offsetWidth;
      rev.classList.add("spin-kick");
      setTimeout(function () { if (rev) rev.classList.remove("spin-kick"); }, 520);
    }
    if (cyl) {
      var start = performance.now();
      var dur = 750;
      function frame(now) {
        var p = Math.min(1, (now - start) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        var ang = ease * 1080;
        cyl.setAttribute("transform", "translate(210,112) rotate(" + ang + ")");
        if (p < 1) requestAnimationFrame(frame);
        else if (typeof paint === "function") paint();
      }
      requestAnimationFrame(frame);
    }
  }

  function note(last) {
    if (!last) return;
    var who = last.by === MP.selfId ? t("bjYou") : oppName;
    var tgt = last.target == null ? who :
      (last.target === MP.selfId ? t("bjYou") : (last.target === "self" ? who : oppName));
    if (last.kind === "spin") { animSpin(); feedLine(body, t("rrSpun", { who: who }), ""); }
    else if (last.kind === "click") { animClick(); feedLine(body, t("rrClickAt", { who: who, target: tgt }), "good"); }
    else if (last.kind === "bang") {
      flashBang();
      feedLine(body, t("rrBangAt", { who: who, target: tgt }), "bad");
    }
  }

  document.getElementById("rr-spin").onclick = function () {
    if (st.over || st.turn !== MP.selfId || st.spun) return;
    mpSendMsg({ t: "mpg", act: "spin" });
  };
  document.getElementById("rr-shot").onclick = function () {
    if (st.over || st.turn !== MP.selfId) return;
    st.hammer = true; paint();
    mpSendMsg({ t: "mpg", act: "shot", target: "self" });
  };
  document.getElementById("rr-shot-opp").onclick = function () {
    if (st.over || st.turn !== MP.selfId) return;
    st.hammer = true; paint();
    var oppId = MP.match && MP.match.role === "A" ? null : null;
    /* host starts as match.a for role A; send other player's id via match stored on client */
    var other = null;
    if (MP.match) {
      /* clients don't always store peer ids; host routes by self vs other */
      other = "opp";
    }
    mpSendMsg({ t: "mpg", act: "shot", target: "opp" });
  };

  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.pos = m.pos; st.turn = m.turn; st.spun = !!m.spun; st.hammer = false;
      note(m.last); paint();
    } else if (m.t === "mpg_o") {
      st.over = true; st.pos = m.pos != null ? m.pos : st.pos; st.hammer = false;
      note(m.last); paint();
      mpFinish(body, mpgKind(m.winner), 40);
    }
  };
  paint();
}

/* fix target "opp" on host: map to the other player id */
(function () {
  var _on = MPG.rr.onMsg;
  MPG.rr.onMsg = function (match, id, m) {
    if (m && m.act === "shot" && m.target === "opp") {
      m = { act: "shot", target: mpgOther(match, id) };
    }
    return _on(match, id, m);
  };
})();

/* register every game that is not multiplayer yet */
(function () {
  var all = GAMES.concat(typeof BONUS_GAMES !== "undefined" ? BONUS_GAMES : []);
  for (var i = 0; i < all.length; i++) {
    (function (g) {
      if (g.mp || g.view === viewShop) return;
      var id = "d_" + g.name;
      g.mp = id;
      MPG[id] = {
        start: function (match) {
          match.s = { scores: {} };
          match.timer = setTimeout(function () {
            /* safety net: someone's tab died - resolve with what we have */
            var sc = match.s.scores;
            var ha = sc[match.a] !== undefined, hb = sc[match.b] !== undefined;
            if (!match.over) {
              mpgOver(match, ha && !hb ? match.a : (hb && !ha ? match.b : null),
                { sa: ha ? sc[match.a] : null, sb: hb ? sc[match.b] : null });
            }
          }, (MPD.secs + 15) * 1000 + 4000);
          mpgSend(match, { go: true });
        },
        onMsg: function (match, id, m) {
          var s = match.s;
          if (typeof m.score !== "number" || isNaN(m.score) || s.scores[id] !== undefined) return;
          s.scores[id] = Math.max(-1e7, Math.min(1e7, Math.floor(m.score)));
          if (s.scores[match.a] === undefined || s.scores[match.b] === undefined) return;
          var a = s.scores[match.a], b = s.scores[match.b];
          mpgOver(match, a > b ? match.a : (b > a ? match.b : null), { sa: a, sb: b });
        },
        view: function () { viewDuel(g); }
      };
    })(all[i]);
  }
})();

/* ==== mp_extra (bespoke MP) ==== */

/* ============================================================
   EXTRA MULTIPLAYER (turn-based bespoke modes) - added by AgentOne
   Memory Race, Higher-Lower Duel, Math Race, Whack Race
   Uses the same host-authoritative MPG protocol as mpgames.js.
   ============================================================ */

/* ---------- Memory Race: same board, take turns, most pairs wins ---------- */
MPG.mmrace = {
  start: function (match) {
    var SYMS = ["@","#","$","%","&","*","+","="];
    var deck = SYMS.concat(SYMS);
    for (var i = deck.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = deck[i]; deck[i] = deck[j]; deck[j] = t;
    }
    match.s = { deck: deck, found: [], turn: match.a, sa: 0, sb: 0, open: [], lock: null };
    for (var k = 0; k < 16; k++) match.s.found.push(false);
    mpgSend(match, { deck: deck, found: match.s.found, turn: match.a, sa: 0, sb: 0, open: [], last: null });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (s.turn !== id || s.lock) return;
    var i = m.i;
    if (typeof i !== "number" || i < 0 || i > 15 || s.found[i]) return;
    for (var k = 0; k < s.open.length; k++) if (s.open[k] === i) return;
    s.open.push(i);
    if (s.open.length === 1) {
      mpgSend(match, { deck: s.deck, found: s.found, turn: s.turn, sa: s.sa, sb: s.sb, open: s.open.slice(), last: {by:id, kind:"flip", i:i} });
      return;
    }
    var a = s.open[0], b = s.open[1];
    if (s.deck[a] === s.deck[b]) {
      s.found[a] = true; s.found[b] = true;
      if (id === match.a) s.sa++; else s.sb++;
      s.open = [];
      var done = true; for (var j = 0; j < 16; j++) if (!s.found[j]) { done = false; break; }
      if (done) {
        var w = s.sa > s.sb ? match.a : (s.sb > s.sa ? match.b : null);
        mpgOver(match, w, { deck: s.deck, found: s.found, sa: s.sa, sb: s.sb, open: [], last: {by:id, kind:"match", a:a, b:b} });
        return;
      }
      /* same player goes again on a match */
      mpgSend(match, { deck: s.deck, found: s.found, turn: s.turn, sa: s.sa, sb: s.sb, open: [], last: {by:id, kind:"match", a:a, b:b} });
      return;
    }
    /* mismatch: reveal briefly, then flip back and pass turn */
    mpgSend(match, { deck: s.deck, found: s.found, turn: s.turn, sa: s.sa, sb: s.sb, open: s.open.slice(), last: {by:id, kind:"miss", a:a, b:b}, lock: true });
    s.lock = { a: a, b: b, next: mpgOther(match, id) };
    setTimeout(function () {
      if (!match || match.over || !s.lock) return;
      s.open = [];
      s.turn = s.lock.next;
      s.lock = null;
      mpgSend(match, { deck: s.deck, found: s.found, turn: s.turn, sa: s.sa, sb: s.sb, open: [], last: null });
    }, 900);
  },
  view: function () { viewMPMemoryRace(); }
};

function viewMPMemoryRace() {
  var body = mountPanel("memName");
  var st = { deck: [], found: [], turn: null, sa: 0, sb: 0, open: [], over: false };
  body.innerHTML =
    '<p class="hint">' + esc(t("mpMemRule")) + ' - vs ' + esc(MP.match ? MP.match.opp : "?") + '</p>' +
    '<div class="mp-score" id="mmr-line"></div>' +
    '<div class="mem-grid" id="mmr-grid"></div>' +
    '<p class="hint" id="mmr-msg"></p>' +
    '<div class="feed" id="g-feed"></div>';
  function paint() {
    var line = document.getElementById("mmr-line");
    if (line) line.textContent = t("mpMemScore", { a: st.sa, b: st.sb });
    var g = document.getElementById("mmr-grid");
    if (!g) return;
    var h = "";
    for (var i = 0; i < 16; i++) {
      var up = st.found[i] || st.open.indexOf(i) !== -1;
      var cls = "mem-tile" + (up ? " up" : "") + (st.found[i] ? " matched" : "");
      h += '<button class="' + cls + '" type="button" data-i="' + i + '">' + (up ? esc(st.deck[i]) : "?") + '</button>';
    }
    g.innerHTML = h;
    var tiles = g.getElementsByClassName("mem-tile");
    for (var j = 0; j < tiles.length; j++) {
      (function (btn) {
        btn.onclick = function () {
          if (st.over || st.turn !== MP.selfId) return;
          var idx = parseInt(btn.getAttribute("data-i"), 10);
          if (st.found[idx] || st.open.indexOf(idx) !== -1) return;
          mpSendMsg({ t: "mpg", i: idx });
        };
      })(tiles[j]);
    }
    var msg = document.getElementById("mmr-msg");
    if (msg) msg.textContent = st.over ? "" : (st.turn === MP.selfId ? t("mpYourTurn") : t("mpWaitTurn"));
  }
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.deck = m.deck; st.found = m.found; st.turn = m.turn; st.sa = m.sa; st.sb = m.sb; st.open = m.open || [];
      if (m.last && m.last.kind === "match") feedLine(body, (m.last.by === MP.selfId ? t("memMatch", {s: st.deck[m.last.a]}) : t("mpMemOppMatch")), "good");
      if (m.last && m.last.kind === "miss") feedLine(body, t("mpMemMiss"), "");
      paint();
    } else if (m.t === "mpg_o") {
      st.deck = m.deck; st.found = m.found; st.sa = m.sa; st.sb = m.sb; st.open = []; st.over = true;
      paint();
      var kind = m.winner === null ? "draw" : (m.winner === MP.selfId ? "win" : "lose");
      if (kind === "win") feedLine(body, t("mpMemWinPairs"), "good");
      else if (kind === "lose") feedLine(body, t("mpMemLosePairs"), "bad");
      mpFinish(body, kind, 50);
    }
  };
}

/* ---------- Higher-Lower Duel: same deck, both guess, more right wins ---------- */
MPG.hl2 = {
  start: function (match) {
    var pool = ["\u2665","\u2666","\u2663","\u2660"];
    var card = 1 + Math.floor(Math.random() * 13);
    var suit = pool[Math.floor(Math.random() * 4)];
    match.s = { card: card, suit: suit, round: 0, max: 10, picks: {}, sa: 0, sb: 0, next: 0, nextSuit: "" };
    mpgSend(match, { card: card, suit: suit, round: 0, max: 10, sa: 0, sb: 0, need: true });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (m.pick !== "h" && m.pick !== "l") return;
    if (s.picks[id]) return;
    s.picks[id] = m.pick;
    if (!s.picks[match.a] || !s.picks[match.b]) return;
    var pool = ["\u2665","\u2666","\u2663","\u2660"];
    var next = 1 + Math.floor(Math.random() * 13);
    var nextSuit = pool[Math.floor(Math.random() * 4)];
    /* avoid tie with same rank when possible (re-roll once) */
    if (next === s.card) next = 1 + Math.floor(Math.random() * 13);
    var isHigher = next > s.card;
    var aOk = (s.picks[match.a] === "h") === isHigher;
    var bOk = (s.picks[match.b] === "h") === isHigher;
    if (next !== s.card) { if (aOk) s.sa++; if (bOk) s.sb++; }
    s.round++;
    var roundInfo = { card: s.card, suit: s.suit, next: next, nextSuit: nextSuit,
      pa: s.picks[match.a], pb: s.picks[match.b], aOk: aOk, bOk: bOk, round: s.round, max: s.max, sa: s.sa, sb: s.sb };
    s.card = next; s.suit = nextSuit; s.picks = {};
    if (s.round >= s.max) {
      var w = s.sa > s.sb ? match.a : (s.sb > s.sa ? match.b : null);
      mpgOver(match, w, roundInfo);
      return;
    }
    mpgSend(match, { card: s.card, suit: s.suit, round: s.round, max: s.max, sa: s.sa, sb: s.sb, need: true, prev: roundInfo });
  },
  view: function () { viewMPHilo(); }
};

function viewMPHilo() {
  var body = mountPanel("hiloName");
  var st = { card: 1, suit: "\u2665", round: 0, max: 10, sa: 0, sb: 0, over: false, pending: false };
  body.innerHTML =
    '<p class="hint">' + esc(t("mpHiloRule")) + ' - vs ' + esc(MP.match ? MP.match.opp : "?") + '</p>' +
    '<div class="mp-score" id="hl2-line"></div>' +
    '<p class="hint" id="hl2-cur"></p>' +
    '<div class="hilo-cards" id="hl2-cards"></div>' +
    '<div class="hilo-actions">' +
      '<button class="btn" id="hl2-up" type="button">&#9650; ' + esc(t("hiloH")) + '</button>' +
      '<button class="btn alt" id="hl2-down" type="button">&#9660; ' + esc(t("hiloL")) + '</button>' +
    '</div>' +
    '<p class="hint" id="hl2-msg"></p>' +
    '<div class="feed" id="g-feed"></div>';
  function paint() {
    var line = document.getElementById("hl2-line");
    if (line) line.textContent = t("mpHiloScore", { r: st.round, m: st.max, a: st.sa, b: st.sb });
    var cur = document.getElementById("hl2-cur");
    if (cur) cur.textContent = t("hiloCurrent");
    var cards = document.getElementById("hl2-cards");
    if (cards) cards.innerHTML = cardHtml(st.card, st.suit);
    var up = document.getElementById("hl2-up"), down = document.getElementById("hl2-down");
    if (up) up.disabled = st.over || st.pending;
    if (down) down.disabled = st.over || st.pending;
    var msg = document.getElementById("hl2-msg");
    if (msg) msg.textContent = st.over ? "" : (st.pending ? t("mpWaitTurn") : t("mpHiloPick"));
  }
  document.getElementById("hl2-up").onclick = function () { if (st.over || st.pending) return; st.pending = true; paint(); mpSendMsg({t:"mpg", pick:"h"}); };
  document.getElementById("hl2-down").onclick = function () { if (st.over || st.pending) return; st.pending = true; paint(); mpSendMsg({t:"mpg", pick:"l"}); };
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.card = m.card; st.suit = m.suit; st.round = m.round; st.max = m.max; st.sa = m.sa; st.sb = m.sb; st.pending = false;
      if (m.prev) {
        var p = m.prev;
        var who = (p.pa === "h" ? "H" : "L") + " / " + (p.pb === "h" ? "H" : "L");
        feedLine(body, t("mpHiloRound", { n: cardRankName(p.next), a: p.aOk ? "+" : "0", b: p.bOk ? "+" : "0" }), "");
      }
      paint();
    } else if (m.t === "mpg_o") {
      st.sa = m.sa; st.sb = m.sb; st.round = m.max; st.over = true; st.pending = false;
      feedLine(body, t("mpHiloRound", { n: cardRankName(m.next), a: m.aOk ? "+" : "0", b: m.bOk ? "+" : "0" }), "");
      paint();
      mpFinish(body, mpgKind(m.winner), 40);
    }
  };
}

/* ---------- Math Race: 10 shared questions, more correct wins ---------- */
MPG.mathr = {
  start: function (match) {
    var qs = [];
    for (var i = 0; i < 10; i++) qs.push(makeMathQuestion(i < 3 ? 1 : (i < 7 ? 2 : 3)));
    match.s = { qs: qs, qi: 0, sa: 0, sb: 0, ans: {} };
    mpgSend(match, { qi: 0, total: 10, q: qs[0].text, sa: 0, sb: 0, msg: null });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (s.ans[id] !== undefined) return;
    if (typeof m.a !== "number" || isNaN(m.a)) return;
    s.ans[id] = m.a;
    if (s.ans[match.a] === undefined || s.ans[match.b] === undefined) return;
    var q = s.qs[s.qi];
    var aOk = s.ans[match.a] === q.ans;
    var bOk = s.ans[match.b] === q.ans;
    if (aOk) s.sa++; if (bOk) s.sb++;
    var info = { qi: s.qi, total: 10, ans: q.ans, aa: s.ans[match.a], ab: s.ans[match.b], aOk: aOk, bOk: bOk, sa: s.sa, sb: s.sb };
    s.qi++; s.ans = {};
    if (s.qi >= 10) {
      var w = s.sa > s.sb ? match.a : (s.sb > s.sa ? match.b : null);
      mpgOver(match, w, info);
      return;
    }
    mpgSend(match, { qi: s.qi, total: 10, q: s.qs[s.qi].text, sa: s.sa, sb: s.sb, prev: info });
  },
  view: function () { viewMPMathRace(); }
};

function viewMPMathRace() {
  var body = mountPanel("mathName");
  var st = { qi: 0, total: 10, q: "", sa: 0, sb: 0, over: false, sent: false };
  body.innerHTML =
    '<p class="hint">' + esc(t("mpMathRule")) + ' - vs ' + esc(MP.match ? MP.match.opp : "?") + '</p>' +
    '<div class="mp-score" id="mr-line"></div>' +
    '<div class="math-q" id="mr-q">...</div>' +
    '<div class="row">' +
      '<input class="num-input" id="mr-in" type="number" placeholder="?">' +
      '<button class="btn" id="mr-go" type="button">' + esc(t("mathGo")) + '</button>' +
    '</div>' +
    '<p class="hint" id="mr-msg"></p>' +
    '<div class="feed" id="g-feed"></div>';
  function paint() {
    var line = document.getElementById("mr-line");
    if (line) line.textContent = t("mpMathScore", { q: Math.min(st.qi + 1, st.total), t: st.total, a: st.sa, b: st.sb });
    var q = document.getElementById("mr-q");
    if (q) q.textContent = st.q ? (st.q + " = ?") : "...";
    var inp = document.getElementById("mr-in");
    var go = document.getElementById("mr-go");
    if (inp) inp.disabled = st.over || st.sent;
    if (go) go.disabled = st.over || st.sent;
    var msg = document.getElementById("mr-msg");
    if (msg) msg.textContent = st.over ? "" : (st.sent ? t("mpWaitTurn") : t("mpMathAnswer"));
  }
  function send() {
    if (st.over || st.sent) return;
    var inp = document.getElementById("mr-in");
    var v = parseInt(inp.value, 10);
    if (isNaN(v)) return;
    st.sent = true; paint();
    mpSendMsg({ t: "mpg", a: v });
    inp.value = "";
  }
  document.getElementById("mr-go").onclick = send;
  document.getElementById("mr-in").onkeydown = function (e) { e = e || window.event; if (e.keyCode === 13) send(); };
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.qi = m.qi; st.total = m.total; st.q = m.q; st.sa = m.sa; st.sb = m.sb; st.sent = false;
      if (m.prev) feedLine(body, t("mpMathRound", { ans: m.prev.ans, a: m.prev.aOk ? "OK" : "X", b: m.prev.bOk ? "OK" : "X" }), m.prev.aOk ? "good" : "bad");
      paint();
      var inp = document.getElementById("mr-in"); if (inp && !inp.disabled) inp.focus();
    } else if (m.t === "mpg_o") {
      st.sa = m.sa; st.sb = m.sb; st.over = true; st.sent = false;
      feedLine(body, t("mpMathRound", { ans: m.ans, a: m.aOk ? "OK" : "X", b: m.bOk ? "OK" : "X" }), m.aOk ? "good" : "bad");
      paint();
      mpFinish(body, mpgKind(m.winner), 50);
    }
  };
}

/* ---------- Whack Race: 30s, hit the mole, highest score wins ---------- */
MPG.wamr = {
  start: function (match) {
    match.s = { mole: Math.floor(Math.random() * 9), scores: {}, moves: 0, maxMoves: 20 };
    match.s.scores[match.a] = 0; match.s.scores[match.b] = 0;
    mpgSend(match, { mole: match.s.mole, sa: 0, sb: 0, moves: 0, maxMoves: 20 });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (match.over) return;
    if (typeof m.i !== "number" || m.i < 0 || m.i > 8) return;
    s.moves++;
    var hit = (m.i === s.mole);
    if (hit) {
      s.scores[id] = (s.scores[id] || 0) + 1;
    }
    /* always move mole so it doesn't get stuck */
    s.mole = Math.floor(Math.random() * 9);
    if (s.moves >= s.maxMoves) {
      var sa = s.scores[match.a] || 0, sb = s.scores[match.b] || 0;
      var w = sa > sb ? match.a : (sb > sa ? match.b : null);
      mpgOver(match, w, { sa: sa, sb: sb, mole: -1, moves: s.moves, maxMoves: s.maxMoves });
      return;
    }
    mpgSend(match, { mole: s.mole, sa: s.scores[match.a] || 0, sb: s.scores[match.b] || 0, moves: s.moves, maxMoves: s.maxMoves, last: {by:id, hit: hit} });
  },
  view: function () { viewMPWhackRace(); }
};

function viewMPWhackRace() {
  var body = mountPanel("wamName");
  var st = { mole: -1, sa: 0, sb: 0, moves: 0, maxMoves: 20, over: false };
  body.innerHTML =
    '<p class="hint">' + esc(t("mpWamRule")) + ' - vs ' + esc(MP.match ? MP.match.opp : "?") + '</p>' +
    '<div class="mp-score" id="wr-line"></div>' +
    '<div class="wam-grid" id="wr-grid"></div>' +
    '<div class="feed" id="g-feed"></div>';
  function build() {
    var g = document.getElementById("wr-grid");
    var h = "";
    for (var i = 0; i < 9; i++) h += '<div class="wam-hole" data-i="' + i + '"></div>';
    g.innerHTML = h;
    var holes = g.getElementsByClassName("wam-hole");
    for (var j = 0; j < holes.length; j++) {
      (function (el) {
        el.onclick = function () {
          if (st.over) return;
          var idx = parseInt(el.getAttribute("data-i"), 10);
          mpSendMsg({ t: "mpg", i: idx });
        };
      })(holes[j]);
    }
  }
  function paint() {
    var line = document.getElementById("wr-line");
    if (line) line.textContent = t("mpWamScore", { a: st.sa, b: st.sb, n: st.moves, m: st.maxMoves });
    var g = document.getElementById("wr-grid");
    if (!g) return;
    var holes = g.getElementsByClassName("wam-hole");
    for (var i = 0; i < holes.length; i++) {
      holes[i].innerHTML = (i === st.mole) ? '<span class="mole">&#9679;</span>' : "";
      holes[i].className = "wam-hole" + (i === st.mole ? " up" : "");
    }
  }
  build();
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      st.mole = m.mole; st.sa = m.sa; st.sb = m.sb; st.moves = m.moves; st.maxMoves = m.maxMoves;
      paint();
    } else if (m.t === "mpg_o") {
      st.mole = -1; st.sa = m.sa; st.sb = m.sb; st.moves = m.maxMoves; st.over = true;
      paint();
      mpFinish(body, mpgKind(m.winner), 40);
    }
  };
}

/* ---------- remap selected games to bespoke MP versions ---------- */
(function () {
  var map = { memName: "mmrace", hiloName: "hl2", mathName: "mathr", wamName: "wamr" };
  var all = GAMES.concat(typeof BONUS_GAMES !== "undefined" ? BONUS_GAMES : []);
  for (var i = 0; i < all.length; i++) {
    if (map[all[i].name]) all[i].mp = map[all[i].name];
  }
  /* also tag solo view games that are in GAMES if somehow missing mp is fine; map does it */
})();

/* ==== solve.js ==== */
/* ============================================================
   kocik's arcade - "SET IT FOR EACH OTHER" multiplayer
   Each player secretly makes a puzzle for the OTHER one:
     Guess the Number (a number), Hangman (a word),
     Mastermind (a code), Depth Charge (a hidden submarine).
   Then both solve at the same time. Fewer mistakes/tries wins.
   Host-authoritative (the host keeps both secrets). Needs mpgames.js.
   ============================================================ */

var SOLVE_WORD_RE = /^[A-ZĄĆĘŁŃÓŚŹŻ]$/;

/* ---------- host side: one generic engine, one def per game ---------- */
function mpsMake(def, view) {
  function push(match, who, fb) {
    var s = match.s, ids = [match.a, match.b];
    for (var i = 0; i < 2; i++) {
      var id = ids[i], oid = ids[1 - i], p = s.pz[id], o = s.pz[oid];
      var msg = { t: "mpg_s", ph: "play", mine: def.view(p), done: p.done, solved: p.solved,
        opp: { used: o.used, done: o.done, solved: o.solved } };
      if (id === who && fb !== undefined) msg.fb = fb;
      mpDeliver(id, msg);
    }
  }
  return {
    start: function (match) {
      match.s = { ph: "setup", sec: {}, pz: {} };
      mpgSend(match, { ph: "setup" });
    },
    onMsg: function (match, id, m) {
      var s = match.s;
      if (s.ph === "setup") {
        if (m.secret === undefined || s.sec[id] !== undefined) return;
        var v = def.validate(m.secret);
        if (v === null) { mpDeliver(id, { t: "mpg_s", ph: "setup", err: true }); return; }
        s.sec[id] = v;
        mpDeliver(id, { t: "mpg_s", ph: "wait" });
        if (s.sec[match.a] !== undefined && s.sec[match.b] !== undefined) {
          s.ph = "play";
          s.pz[match.a] = def.init(s.sec[match.b]);
          s.pz[match.b] = def.init(s.sec[match.a]);
          push(match, null);
        }
        return;
      }
      if (m.g === undefined) return;
      var p = s.pz[id];
      if (!p || p.done) return;
      var r = def.guess(p, m.g);
      if (r.bad) return;
      push(match, id, r.fb);
      var pa = s.pz[match.a], pb = s.pz[match.b];
      if (pa.done && pb.done) {
        var w = null;
        if (pa.solved && !pb.solved) w = match.a;
        else if (pb.solved && !pa.solved) w = match.b;
        else if (pa.solved && pb.solved) {
          var ca = def.cost(pa), cb = def.cost(pb);
          if (ca < cb) w = match.a; else if (cb < ca) w = match.b;
        }
        mpgOver(match, w, { secA: def.reveal(s.sec[match.a]), secB: def.reveal(s.sec[match.b]),
          ua: pa.used, ub: pb.used, sa: pa.solved, sb: pb.solved });
      }
    },
    view: view
  };
}

/* ----- Guess the number ----- */
var SOLVE_GN = {
  validate: function (raw) {
    var n = parseInt(raw, 10);
    return (isNaN(n) || n < 1 || n > 100) ? null : n;
  },
  init: function (n) { return { secret: n, used: 0, hist: [], solved: false, done: false, max: 7 }; },
  guess: function (p, g) {
    g = parseInt(g, 10);
    if (isNaN(g) || g < 1 || g > 100) return { bad: true };
    p.used++;
    var res = g < p.secret ? "low" : (g > p.secret ? "high" : "win");
    p.hist.push([g, res]);
    if (res === "win") { p.solved = true; p.done = true; }
    else if (p.used >= p.max) p.done = true;
    return { fb: res };
  },
  view: function (p) { return { hist: p.hist, max: p.max, used: p.used }; },
  cost: function (p) { return p.used; },
  reveal: function (n) { return n; }
};

/* ----- Hangman ----- */
var SOLVE_HANG = {
  validate: function (raw) {
    var w = String(raw || "").toUpperCase().replace(/\s+/g, "");
    if (w.length < 3 || w.length > 14) return null;
    for (var i = 0; i < w.length; i++) if (!SOLVE_WORD_RE.test(w.charAt(i))) return null;
    return w;
  },
  init: function (w) { return { word: w, letters: {}, wrong: 0, wrongL: [], used: 0, solved: false, done: false, max: 6 }; },
  guess: function (p, g) {
    g = String(g || "").toUpperCase();
    if (g.length !== 1 || !SOLVE_WORD_RE.test(g) || p.letters[g]) return { bad: true };
    p.letters[g] = true;
    p.used++;
    if (p.word.indexOf(g) === -1) { p.wrong++; p.wrongL.push(g); }
    var all = true;
    for (var i = 0; i < p.word.length; i++) if (!p.letters[p.word.charAt(i)]) all = false;
    if (all) { p.solved = true; p.done = true; }
    else if (p.wrong >= p.max) p.done = true;
    return { fb: p.word.indexOf(g) === -1 ? "miss" : "hit" };
  },
  view: function (p) {
    var mask = [];
    for (var i = 0; i < p.word.length; i++) {
      var c = p.word.charAt(i);
      mask.push(p.letters[c] || p.done ? c : "_");
    }
    return { mask: mask.join(" "), wrongL: p.wrongL, wrong: p.wrong, max: p.max, used: p.used, tried: p.letters };
  },
  cost: function (p) { return p.wrong * 100 + p.used; },
  reveal: function (w) { return w; }
};

/* ----- Mastermind ----- */
function solveCodeOk(s) {
  s = String(s || "");
  if (!/^[1-8]{4}$/.test(s)) return false;
  for (var i = 0; i < 4; i++) if (s.indexOf(s.charAt(i)) !== i) return false;
  return true;
}
var SOLVE_MM = {
  validate: function (raw) { raw = String(raw || ""); return solveCodeOk(raw) ? raw : null; },
  init: function (c) { return { code: c, used: 0, hist: [], solved: false, done: false, max: 10 }; },
  guess: function (p, g) {
    g = String(g || "");
    if (!solveCodeOk(g)) return { bad: true };
    var a = 0, b = 0;
    for (var i = 0; i < 4; i++) {
      if (g.charAt(i) === p.code.charAt(i)) a++;
      else if (p.code.indexOf(g.charAt(i)) !== -1) b++;
    }
    p.used++;
    p.hist.push([g, a, b]);
    if (a === 4) { p.solved = true; p.done = true; }
    else if (p.used >= p.max) p.done = true;
    return { fb: [a, b] };
  },
  view: function (p) { return { hist: p.hist, max: p.max, used: p.used }; },
  cost: function (p) { return p.used; },
  reveal: function (c) { return c; }
};

/* ----- Depth Charge (8x8, 3-cell submarine) ----- */
var SOLVE_DC = {
  validate: function (raw) {
    if (!raw || typeof raw.r !== "number" || typeof raw.c !== "number") return null;
    var r = raw.r, c = raw.c, vert = raw.d === 1, cells = [];
    for (var i = 0; i < 3; i++) {
      var rr = vert ? r + i : r, cc = vert ? c : c + i;
      if (rr < 0 || rr > 7 || cc < 0 || cc > 7) return null;
      cells.push(rr * 8 + cc);
    }
    return cells;
  },
  init: function (cells) { return { cells: cells, shots: {}, hits: 0, used: 0, solved: false, done: false, max: 12 }; },
  guess: function (p, g) {
    if (typeof g !== "number" || g < 0 || g > 63 || p.shots[g] !== undefined) return { bad: true };
    p.used++;
    var hit = p.cells.indexOf(g) !== -1;
    p.shots[g] = hit ? 1 : 0;
    if (hit) p.hits++;
    if (p.hits >= 3) { p.solved = true; p.done = true; }
    else if (p.used >= p.max) p.done = true;
    return { fb: hit ? "hit" : "miss" };
  },
  view: function (p) { return { shots: p.shots, hits: p.hits, max: p.max, used: p.used, cells: p.done ? p.cells : null }; },
  cost: function (p) { return p.used; },
  reveal: function (c) { return c; }
};

/* ============================================================
   CLIENT: shared skeleton
   cfg = { name: i18n key of the title, prize, setup(body, submit),
           play(body, m, send), over(body, m, isA) }
   ============================================================ */
function mpsClient(cfg) {
  var body = mountPanel(cfg.name);
  var isA = MP.match && MP.match.role === "A";
  var opp = MP.match ? MP.match.opp : "?";
  var ctl = { opp: opp, isA: isA };
  function send(extra) { extra.t = "mpg"; mpSendMsg(extra); }
  function setup(err) {
    body.innerHTML = '<p class="hint" id="mps-err" style="color:#ff6b6b">' + (err ? esc(t("mpsBad")) : "") + "</p>" +
      '<div id="mps-box"></div><div class="feed" id="g-feed"></div>';
    cfg.setup(document.getElementById("mps-box"), function (secret) { send({ secret: secret }); }, ctl);
  }
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      if (m.ph === "setup") setup(m.err);
      else if (m.ph === "wait") {
        body.innerHTML = '<p class="hint">' + esc(t("mpsWaitSet", { p: opp })) + '</p><div class="feed" id="g-feed"></div>';
      } else if (m.ph === "play") {
        body.innerHTML = '<div id="mps-box"></div><div class="feed" id="g-feed"></div>';
        cfg.play(document.getElementById("mps-box"), m, function (g) { send({ g: g }); }, ctl);
      }
    } else if (m.t === "mpg_o") {
      body.innerHTML = '<div id="mps-box"></div><div class="feed" id="g-feed"></div>';
      var ownSecret = isA ? m.secA : m.secB, theirSecret = isA ? m.secB : m.secA;
      var myUsed = isA ? m.ua : m.ub, theirUsed = isA ? m.ub : m.ua;
      var mySolved = isA ? m.sa : m.sb, theirSolved = isA ? m.sb : m.sa;
      feedLine(body, t("mpsRes", { n: t("bjYou"), u: myUsed, r: mySolved ? t("mpsSolved") : t("mpsFailed") }), mySolved ? "good" : "bad");
      feedLine(body, t("mpsRes", { n: opp, u: theirUsed, r: theirSolved ? t("mpsSolved") : t("mpsFailed") }), "");
      cfg.over(body, { own: ownSecret, theirs: theirSecret }, ctl);
      mpFinish(body, mpgKind(m.winner), cfg.prize);
    }
  };
  /* initial paint before the host's first message */
  body.innerHTML = '<p class="hint">...</p>';
  return ctl;
}

function mpsOppLine(m, opp) {
  var o = m.opp || {};
  return '<p class="hint">' + esc(opp) + ": " + o.used + " " + esc(t("mpsTriesUsed")) +
    (o.solved ? " - " + esc(t("mpsSolved")) : (o.done ? " - " + esc(t("mpsFailed")) : "")) + "</p>";
}

/* ----- client: Guess the Number ----- */
function viewMPGuessSet() {
  mpsClient({
    name: "guessName", prize: 50,
    setup: function (box, submit, ctl) {
      box.innerHTML = '<p class="hint">' + esc(t("mpsSetNum", { p: ctl.opp })) + "</p>" +
        '<div class="mp-row"><input class="num-input" id="mps-in" type="number" min="1" max="100">' +
        '<button class="btn" id="mps-go" type="button">' + esc(t("mpsLock")) + "</button></div>";
      document.getElementById("mps-go").onclick = function () { submit(document.getElementById("mps-in").value); };
      document.getElementById("mps-in").onkeydown = function (e) { if ((e || window.event).keyCode === 13) document.getElementById("mps-go").onclick(); };
    },
    play: function (box, m, send, ctl) {
      var h = '<p class="hint">' + esc(t("mpsGuessNum", { p: ctl.opp, n: m.mine.max - m.mine.used })) + "</p>";
      for (var i = 0; i < m.mine.hist.length; i++) {
        var x = m.mine.hist[i];
        h += '<div class="feed-line ' + (x[1] === "win" ? "good" : "bad") + '">' + x[0] + " - " +
          esc(x[1] === "low" ? t("mpsLow") : (x[1] === "high" ? t("mpsHigh") : t("mpsSolved"))) + "</div>";
      }
      if (!m.done) {
        h += '<div class="mp-row"><input class="num-input" id="mps-in" type="number" min="1" max="100">' +
          '<button class="btn" id="mps-go" type="button">' + esc(t("guessBtn")) + "</button></div>";
      } else h += '<p class="hint">' + esc(t("mpBjWait")) + "</p>";
      h += mpsOppLine(m, ctl.opp);
      box.innerHTML = h;
      var go = document.getElementById("mps-go"), inp = document.getElementById("mps-in");
      if (go) {
        go.onclick = function () { var v = parseInt(inp.value, 10); if (!isNaN(v)) send(v); };
        inp.onkeydown = function (e) { if ((e || window.event).keyCode === 13) go.onclick(); };
        inp.focus();
      }
    },
    over: function (body, s, ctl) {
      feedLine(body, t("mpsMine", { x: s.own }), "");
      feedLine(body, t("mpsReveal", { p: ctl.opp, x: s.theirs }), "");
    }
  });
}

/* ----- client: Hangman ----- */
function viewMPHangSet() {
  mpsClient({
    name: "hangName", prize: 50,
    setup: function (box, submit, ctl) {
      box.innerHTML = '<p class="hint">' + esc(t("mpsSetWord", { p: ctl.opp })) + "</p>" +
        '<div class="mp-row"><input class="text-input" id="mps-in" maxlength="14" autocomplete="off">' +
        '<button class="btn" id="mps-go" type="button">' + esc(t("mpsLock")) + "</button></div>";
      document.getElementById("mps-go").onclick = function () { submit(document.getElementById("mps-in").value); };
      document.getElementById("mps-in").onkeydown = function (e) { if ((e || window.event).keyCode === 13) document.getElementById("mps-go").onclick(); };
    },
    play: function (box, m, send, ctl) {
      var v = m.mine;
      var h = '<p class="hint">' + esc(t("mpsGuessWord", { w: v.wrong, m: v.max })) + "</p>" +
        '<div class="mp-score" style="letter-spacing:6px">' + esc(v.mask) + "</div>" +
        '<p class="hint">' + esc(t("mpsWrongL")) + " " + esc(v.wrongL.join(" ")) + "</p>";
      if (!m.done) {
        var al = hangAlphabet();
        h += '<div class="mp-row" style="flex-wrap:wrap">';
        for (var i = 0; i < al.length; i++) {
          var c = al.charAt(i);
          h += '<button class="btn small" type="button" data-l="' + c + '"' + (v.tried[c] ? " disabled" : "") + ">" + c + "</button>";
        }
        h += "</div>";
      } else h += '<p class="hint">' + esc(t("mpBjWait")) + "</p>";
      h += mpsOppLine(m, ctl.opp);
      box.innerHTML = h;
      var bs = box.getElementsByClassName("btn");
      for (var k = 0; k < bs.length; k++) {
        (function (b) { if (b.getAttribute("data-l")) b.onclick = function () { send(b.getAttribute("data-l")); }; })(bs[k]);
      }
    },
    over: function (body, s, ctl) {
      feedLine(body, t("mpsMine", { x: s.own }), "");
      feedLine(body, t("mpsReveal", { p: ctl.opp, x: s.theirs }), "");
    }
  });
}

/* ----- client: Mastermind ----- */
function viewMPMastSet() {
  mpsClient({
    name: "mmName", prize: 60,
    setup: function (box, submit, ctl) {
      box.innerHTML = '<p class="hint">' + esc(t("mpsSetCode", { p: ctl.opp })) + "</p>" +
        '<div class="mp-row"><input class="text-input" id="mps-in" maxlength="4" autocomplete="off" placeholder="1234">' +
        '<button class="btn" id="mps-go" type="button">' + esc(t("mpsLock")) + "</button></div>";
      document.getElementById("mps-go").onclick = function () { submit(document.getElementById("mps-in").value); };
      document.getElementById("mps-in").onkeydown = function (e) { if ((e || window.event).keyCode === 13) document.getElementById("mps-go").onclick(); };
    },
    play: function (box, m, send, ctl) {
      var h = '<p class="hint">' + esc(t("mpsGuessCode", { n: m.mine.max - m.mine.used })) + "</p>";
      for (var i = 0; i < m.mine.hist.length; i++) {
        var x = m.mine.hist[i];
        h += '<div class="feed-line ' + (x[1] === 4 ? "good" : "") + '">' + x[0] + "  " +
          esc(t("mpsAB", { a: x[1], b: x[2] })) + "</div>";
      }
      if (!m.done) {
        h += '<div class="mp-row"><input class="text-input" id="mps-in" maxlength="4" autocomplete="off" placeholder="1234">' +
          '<button class="btn" id="mps-go" type="button">' + esc(t("guessBtn")) + "</button></div>";
      } else h += '<p class="hint">' + esc(t("mpBjWait")) + "</p>";
      h += mpsOppLine(m, ctl.opp);
      box.innerHTML = h;
      var go = document.getElementById("mps-go"), inp = document.getElementById("mps-in");
      if (go) {
        go.onclick = function () { if (solveCodeOk(inp.value)) send(inp.value); else toast(t("mpsBad")); };
        inp.onkeydown = function (e) { if ((e || window.event).keyCode === 13) go.onclick(); };
        inp.focus();
      }
    },
    over: function (body, s, ctl) {
      feedLine(body, t("mpsMine", { x: s.own }), "");
      feedLine(body, t("mpsReveal", { p: ctl.opp, x: s.theirs }), "");
    }
  });
}

/* ----- client: Depth Charge ----- */
function solveGrid(cls) {
  var h = '<div class="gx-grid" style="grid-template-columns:repeat(8,1fr);max-width:360px">';
  for (var i = 0; i < 64; i++) h += '<div class="gx-cell ' + (cls[i] || "") + '" data-i="' + i + '"></div>';
  return h + "</div>";
}
function viewMPDepthSet() {
  mpsClient({
    name: "dcName", prize: 70,
    setup: function (box, submit, ctl) {
      var st = { r: -1, c: -1, d: 0 };
      function paint() {
        var cls = {};
        if (st.r >= 0) {
          for (var i = 0; i < 3; i++) {
            var rr = st.d ? st.r + i : st.r, cc = st.d ? st.c : st.c + i;
            if (rr <= 7 && cc <= 7) cls[rr * 8 + cc] = "gx-ship";
          }
        }
        box.innerHTML = '<p class="hint">' + esc(t("mpsSetSub", { p: ctl.opp })) + "</p>" + solveGrid(cls) +
          '<div class="mp-row"><button class="btn alt" id="mps-rot" type="button">' + esc(t("mpsRotate")) + "</button>" +
          '<button class="btn" id="mps-go" type="button">' + esc(t("mpsLock")) + "</button></div>";
        var cs = box.getElementsByClassName("gx-cell");
        for (var k = 0; k < cs.length; k++) {
          (function (c) {
            c.onclick = function () {
              var i2 = parseInt(c.getAttribute("data-i"), 10);
              st.r = Math.floor(i2 / 8); st.c = i2 % 8; paint();
            };
          })(cs[k]);
        }
        document.getElementById("mps-rot").onclick = function () { st.d = st.d ? 0 : 1; paint(); };
        document.getElementById("mps-go").onclick = function () {
          if (st.r < 0) return;
          submit({ r: st.r, c: st.c, d: st.d });
        };
      }
      paint();
    },
    play: function (box, m, send, ctl) {
      var v = m.mine, cls = {}, i;
      for (var k in v.shots) cls[k] = v.shots[k] ? "gx-hit" : "gx-miss";
      if (v.cells) for (i = 0; i < v.cells.length; i++) if (!cls[v.cells[i]]) cls[v.cells[i]] = "gx-ship";
      box.innerHTML = '<p class="hint">' + esc(t("mpsGuessSub", { p: ctl.opp, n: v.max - v.used })) + "</p>" +
        solveGrid(cls) + mpsOppLine(m, ctl.opp);
      if (!m.done) {
        var cs = box.getElementsByClassName("gx-cell");
        for (i = 0; i < cs.length; i++) {
          (function (c) {
            c.onclick = function () { send(parseInt(c.getAttribute("data-i"), 10)); };
          })(cs[i]);
        }
      }
    },
    over: function (body, s, ctl) {}
  });
}

/* ---------- register + swap the menu entries to the new versions ---------- */
MPG.gnset = mpsMake(SOLVE_GN, function () { viewMPGuessSet(); });
MPG.hangset = mpsMake(SOLVE_HANG, function () { viewMPHangSet(); });
MPG.mmset = mpsMake(SOLVE_MM, function () { viewMPMastSet(); });
MPG.dcset = mpsMake(SOLVE_DC, function () { viewMPDepthSet(); });

(function () {
  var map = { guessName: "gnset", hangName: "hangset", mmName: "mmset", dcName: "dcset" };
  var all = GAMES.concat(typeof BONUS_GAMES !== "undefined" ? BONUS_GAMES : []);
  for (var i = 0; i < all.length; i++) {
    if (map[all[i].name]) all[i].mp = map[all[i].name];
  }
})();

/* ==== extra.js ==== */
/* ============================================================
   kocik's arcade - NEW GAMES: Battleship + Chip Challenge
   Each one: vs computer (solo) AND vs friend (room code).
   Needs mpgames.js (MPG registry) - loaded after it.
   ============================================================ */

/* ---------- tiny grid helpers ---------- */
function gxGrid(n, cls, txt, extra) {
  var h = '<div class="gx-grid' + (extra ? " " + extra : "") + '" style="grid-template-columns:repeat(' + n + ',1fr)">';
  for (var i = 0; i < n * n; i++) {
    h += '<div class="gx-cell ' + (cls[i] || "") + '" data-i="' + i + '">' + (txt && txt[i] ? txt[i] : "") + "</div>";
  }
  return h + "</div>";
}
function gxBind(box, sel, fn) {
  var root = typeof sel === "string" ? box.querySelector(sel) : sel;
  if (!root) return;
  var cs = root.getElementsByClassName("gx-cell");
  for (var i = 0; i < cs.length; i++) {
    (function (c) { c.onclick = function () { fn(parseInt(c.getAttribute("data-i"), 10)); }; })(cs[i]);
  }
}

/* ============================================================
   BATTLESHIP - engine
   ============================================================ */
var BS_SHIPS = [5, 4, 3, 3, 2];
var BS_N = 10;

function bsCells(s) {
  var out = [];
  for (var i = 0; i < s.len; i++) out.push(s.h ? s.r * BS_N + s.c + i : (s.r + i) * BS_N + s.c);
  return out;
}
/* every ship in bounds and nothing overlaps */
function bsPlacementOk(ships) {
  var seen = {};
  for (var i = 0; i < ships.length; i++) {
    var s = ships[i];
    if (typeof s.r !== "number" || typeof s.c !== "number" || s.r < 0 || s.c < 0) return false;
    if (s.h ? s.c + s.len > BS_N || s.r >= BS_N : s.r + s.len > BS_N || s.c >= BS_N) return false;
    var cs = bsCells(s);
    for (var k = 0; k < cs.length; k++) {
      if (seen[cs[k]]) return false;
      seen[cs[k]] = true;
    }
  }
  return true;
}
/* host-side check of a fleet sent by a client */
function bsValidFleet(ships) {
  if (!ships || ships.length !== BS_SHIPS.length) return null;
  var lens = [], clean = [];
  for (var i = 0; i < ships.length; i++) {
    var s = ships[i];
    if (!s || typeof s.len !== "number") return null;
    lens.push(s.len);
    clean.push({ len: s.len, r: s.r, c: s.c, h: !!s.h });
  }
  lens.sort(function (a, b) { return b - a; });
  for (var j = 0; j < lens.length; j++) if (lens[j] !== BS_SHIPS[j]) return null;
  return bsPlacementOk(clean) ? clean : null;
}
function bsRandomShips() {
  for (var tries = 0; tries < 500; tries++) {
    var ships = [], ok = true;
    for (var i = 0; i < BS_SHIPS.length && ok; i++) {
      var placed = false;
      for (var a = 0; a < 80 && !placed; a++) {
        var s = { len: BS_SHIPS[i], r: ri(0, BS_N - 1), c: ri(0, BS_N - 1), h: Math.random() < 0.5 };
        if (bsPlacementOk(ships.concat([s]))) { ships.push(s); placed = true; }
      }
      if (!placed) ok = false;
    }
    if (ok) return ships;
  }
  return [{ len: 5, r: 0, c: 0, h: true }, { len: 4, r: 2, c: 0, h: true }, { len: 3, r: 4, c: 0, h: true },
          { len: 3, r: 6, c: 0, h: true }, { len: 2, r: 8, c: 0, h: true }];
}
function bsFleet(ships) {
  var f = { ships: [], map: {}, left: ships.length };
  for (var i = 0; i < ships.length; i++) {
    var cs = bsCells(ships[i]);
    f.ships.push({ len: ships[i].len, cells: cs, hits: 0 });
    for (var k = 0; k < cs.length; k++) f.map[cs[k]] = i;
  }
  return f;
}
/* returns { res: "hit"|"miss", sunk: length of sunk ship or 0, all: fleet destroyed } */
function bsFire(fleet, idx) {
  var si = fleet.map[idx];
  if (si === undefined) return { res: "miss", sunk: 0, all: false };
  var sh = fleet.ships[si];
  sh.hits++;
  var sunk = 0;
  if (sh.hits >= sh.len) { sunk = sh.len; fleet.left--; }
  return { res: "hit", sunk: sunk, all: fleet.left <= 0 };
}
function bsName(idx) { return String.fromCharCode(65 + (idx % BS_N)) + (Math.floor(idx / BS_N) + 1); }

/* computer opponent: hunts on a checkerboard, then chases hits */
function bsBotNew() { return { shot: {}, queue: [] }; }
function bsBotNext(b) {
  var idx = -1;
  while (b.queue.length) {
    var q = b.queue.shift();
    if (!b.shot[q]) { idx = q; break; }
  }
  if (idx < 0) {
    var pool = [], any = [], i;
    for (i = 0; i < BS_N * BS_N; i++) {
      if (b.shot[i]) continue;
      any.push(i);
      if (((Math.floor(i / BS_N) + (i % BS_N)) & 1) === 0) pool.push(i);
    }
    var src = pool.length ? pool : any;
    idx = src[Math.floor(Math.random() * src.length)];
  }
  b.shot[idx] = true;
  return idx;
}
function bsBotLearn(b, idx, r) {
  if (r.res !== "hit") return;
  if (r.sunk) { b.queue = []; return; }
  var row = Math.floor(idx / BS_N), col = idx % BS_N;
  if (col > 0) b.queue.push(idx - 1);
  if (col < BS_N - 1) b.queue.push(idx + 1);
  if (row > 0) b.queue.push(idx - BS_N);
  if (row < BS_N - 1) b.queue.push(idx + BS_N);
}

/* ---------- ship placement UI (shared by solo + multiplayer) ---------- */
function bsPlaceUI(box, onReady) {
  var st = { ships: [], h: true };
  function paint() {
    var cls = {}, i, k;
    for (i = 0; i < st.ships.length; i++) {
      var cs = bsCells(st.ships[i]);
      for (k = 0; k < cs.length; k++) cls[cs[k]] = "gx-ship";
    }
    var done = st.ships.length >= BS_SHIPS.length;
    box.innerHTML =
      '<p class="hint">' + esc(done ? t("bsAllPlaced") : t("bsPlace", { len: BS_SHIPS[st.ships.length] })) + "</p>" +
      '<div id="bs-place">' + gxGrid(BS_N, cls, null, "gx-bs") + "</div>" +
      '<div class="mp-row">' +
        '<button class="btn alt" id="bs-rot" type="button">' + esc(t("mpsRotate")) + "</button>" +
        '<button class="btn alt" id="bs-rnd" type="button">' + esc(t("bsRandom")) + "</button>" +
        '<button class="btn ghost" id="bs-clr" type="button">' + esc(t("bsClear")) + "</button>" +
        '<button class="btn" id="bs-go" type="button"' + (done ? "" : " disabled") + ">" + esc(t("bsReady")) + "</button>" +
      "</div>";
    gxBind(box, "#bs-place", function (idx) {
      if (st.ships.length >= BS_SHIPS.length) return;
      var s = { len: BS_SHIPS[st.ships.length], r: Math.floor(idx / BS_N), c: idx % BS_N, h: st.h };
      if (!bsPlacementOk(st.ships.concat([s]))) { toast(t("bsBadSpot")); return; }
      st.ships.push(s);
      paint();
    });
    document.getElementById("bs-rot").onclick = function () { st.h = !st.h; toast(st.h ? "-->" : "|"); };
    document.getElementById("bs-rnd").onclick = function () { st.ships = bsRandomShips(); paint(); };
    document.getElementById("bs-clr").onclick = function () { st.ships = []; paint(); };
    document.getElementById("bs-go").onclick = function () { if (st.ships.length === BS_SHIPS.length) onReady(st.ships); };
  }
  paint();
}

/* two boards: enemy waters (click) + own fleet */
function bsBoardsHtml(enemyCls, ownCls, enemyTxt) {
  return '<div class="gx-pair">' +
    '<div><div class="hint">' + esc(t("bsEnemy")) + '</div><div id="bs-enemy">' + gxGrid(BS_N, enemyCls, enemyTxt, "gx-bs") + "</div></div>" +
    '<div><div class="hint">' + esc(t("bsYours")) + "</div>" + gxGrid(BS_N, ownCls, null, "gx-bs gx-small") + "</div>" +
    "</div>";
}

/* ---------- Battleship vs computer ---------- */
function viewBattleship() {
  var body = mountPanel("bsName");
  var st = { mine: null, myShips: null, bot: null, botFleet: null, botAi: bsBotNew(),
             enemyMarks: {}, ownMarks: {}, turn: true, over: false, busy: false };

  function startPlacing() {
    body.innerHTML = '<p class="hint">' + esc(t("bsIntro")) + '</p><div id="bs-box"></div>';
    bsPlaceUI(document.getElementById("bs-box"), function (ships) {
      st.myShips = ships;
      st.mine = bsFleet(ships);
      st.botFleet = bsFleet(bsRandomShips());
      render();
    });
  }
  function render() {
    var ec = {}, oc = {}, et = {}, i, k;
    for (k in st.enemyMarks) { ec[k] = st.enemyMarks[k] === "hit" ? "gx-hit" : "gx-miss"; et[k] = st.enemyMarks[k] === "hit" ? "X" : "·"; }
    for (i = 0; i < st.myShips.length; i++) {
      var cs = bsCells(st.myShips[i]);
      for (k = 0; k < cs.length; k++) oc[cs[k]] = "gx-ship";
    }
    for (k in st.ownMarks) oc[k] = st.ownMarks[k] === "hit" ? "gx-hit" : (oc[k] || "") + " gx-miss";
    var feed = document.getElementById("g-feed");
    var keepFeed = feed ? feed.innerHTML : "";
    body.innerHTML = '<p class="hint" id="bs-msg"></p>' + bsBoardsHtml(ec, oc, et) + '<div class="feed" id="g-feed">' + keepFeed + "</div>";
    var msg = document.getElementById("bs-msg");
    if (msg) msg.textContent = st.over ? "" : (st.turn ? t("mpYourTurn") : t("tttThinking"));
    if (!st.over) gxBind(body, "#bs-enemy", fire);
  }
  function fire(idx) {
    if (st.over || !st.turn || st.busy || st.enemyMarks[idx]) return;
    var r = bsFire(st.botFleet, idx);
    st.enemyMarks[idx] = r.res;
    render();
    feedLine(body, t("bsFire", { who: t("bjYou"), c: bsName(idx), r: r.res === "hit" ? (r.sunk ? t("bsSunk", { n: r.sunk }) : t("bsHit")) : t("bsMiss") }),
      r.res === "hit" ? "good" : "");
    if (r.all) { finish(true); return; }
    st.turn = false;
    render();
    setTimeout(botTurn, 650);
  }
  function botTurn() {
    if (st.over) return;
    var idx = bsBotNext(st.botAi);
    var r = bsFire(st.mine, idx);
    bsBotLearn(st.botAi, idx, r);
    st.ownMarks[idx] = r.res;
    st.turn = true;
    render();
    feedLine(body, t("bsFire", { who: t("botName"), c: bsName(idx), r: r.res === "hit" ? (r.sunk ? t("bsSunk", { n: r.sunk }) : t("bsHit")) : t("bsMiss") }),
      r.res === "hit" ? "bad" : "");
    if (r.all) finish(false);
  }
  function finish(won) {
    st.over = true;
    render();
    if (won) {
      var p = award(60);
      feedLine(body, t("youWin"), "good");
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    } else feedLine(body, t("computerWins"), "bad");
    againBtn(body, function () { viewBattleship(); });
  }
  startPlacing();
}

/* ---------- Battleship multiplayer ---------- */
MPG.bs = {
  start: function (match) {
    match.s = { ph: "setup", fl: {}, raw: {}, shot: {}, turn: null };
    match.s.shot[match.a] = {}; match.s.shot[match.b] = {};
    mpgSend(match, { ph: "setup" });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (s.ph === "setup") {
      if (!m.ships || s.fl[id]) return;
      var ships = bsValidFleet(m.ships);
      if (!ships) { mpDeliver(id, { t: "mpg_s", ph: "setup", err: true }); return; }
      s.raw[id] = ships;
      s.fl[id] = bsFleet(ships);
      mpDeliver(id, { t: "mpg_s", ph: "wait" });
      if (s.fl[match.a] && s.fl[match.b]) {
        s.ph = "play";
        s.turn = match.a;
        mpgSend(match, { ph: "play", turn: s.turn, ev: null });
      }
      return;
    }
    if (typeof m.fire !== "number" || m.fire < 0 || m.fire >= BS_N * BS_N) return;
    if (s.turn !== id || s.shot[id][m.fire]) return;
    var other = mpgOther(match, id);
    s.shot[id][m.fire] = true;
    var r = bsFire(s.fl[other], m.fire);
    var ev = { by: id, cell: m.fire, res: r.res, sunk: r.sunk };
    if (r.all) {
      var reveal = {};
      reveal[match.a] = s.raw[match.a]; reveal[match.b] = s.raw[match.b];
      mpgOver(match, id, { ev: ev, shipsA: s.raw[match.a], shipsB: s.raw[match.b] });
      return;
    }
    s.turn = other;
    mpgSend(match, { ph: "play", turn: s.turn, ev: ev });
  },
  view: function () { viewMPBattleship(); }
};

function viewMPBattleship() {
  var body = mountPanel("bsName");
  var opp = MP.match ? MP.match.opp : "?";
  var isA = MP.match && MP.match.role === "A";
  var st = { ships: null, enemy: {}, own: {}, turn: null, over: false, enemyShips: null };

  function setup(err) {
    body.innerHTML = '<p class="hint" style="color:#ff6b6b">' + (err ? esc(t("mpsBad")) : "") + "</p>" +
      '<p class="hint">' + esc(t("bsIntro")) + " - vs " + esc(opp) + '</p><div id="bs-box"></div>';
    bsPlaceUI(document.getElementById("bs-box"), function (ships) {
      st.ships = ships;
      mpSendMsg({ t: "mpg", ships: ships });
    });
  }
  function render() {
    var ec = {}, oc = {}, et = {}, i, k, cs;
    for (k in st.enemy) { ec[k] = st.enemy[k] === "hit" ? "gx-hit" : "gx-miss"; et[k] = st.enemy[k] === "hit" ? "X" : "·"; }
    if (st.enemyShips) {
      for (i = 0; i < st.enemyShips.length; i++) {
        cs = bsCells(st.enemyShips[i]);
        for (k = 0; k < cs.length; k++) if (!ec[cs[k]]) ec[cs[k]] = "gx-ship";
      }
    }
    for (i = 0; i < st.ships.length; i++) {
      cs = bsCells(st.ships[i]);
      for (k = 0; k < cs.length; k++) oc[cs[k]] = "gx-ship";
    }
    for (k in st.own) oc[k] = st.own[k] === "hit" ? "gx-hit" : (oc[k] || "") + " gx-miss";
    var keep = document.getElementById("g-feed");
    var kf = keep ? keep.innerHTML : "";
    var mine = !st.over && st.turn === MP.selfId;
    body.innerHTML = '<p class="hint">' + esc(st.over ? "" : (mine ? t("mpYourTurn") : t("mpWaitTurn"))) + " - vs " + esc(opp) + "</p>" +
      bsBoardsHtml(ec, oc, et) + '<div class="feed" id="g-feed">' + kf + "</div>";
    if (mine) gxBind(body, "#bs-enemy", function (idx) {
      if (st.enemy[idx] || st.turn !== MP.selfId) return;
      st.turn = null;                       /* wait for the host */
      mpSendMsg({ t: "mpg", fire: idx });
    });
  }
  function note(ev) {
    if (!ev) return;
    var mine = ev.by === MP.selfId;
    if (mine) st.enemy[ev.cell] = ev.res; else st.own[ev.cell] = ev.res;
    render();
    feedLine(body, t("bsFire", { who: mine ? t("bjYou") : opp, c: bsName(ev.cell),
      r: ev.res === "hit" ? (ev.sunk ? t("bsSunk", { n: ev.sunk }) : t("bsHit")) : t("bsMiss") }),
      ev.res === "hit" ? (mine ? "good" : "bad") : "");
  }
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      if (m.ph === "setup") setup(m.err);
      else if (m.ph === "wait") body.innerHTML = '<p class="hint">' + esc(t("mpsWaitSet", { p: opp })) + '</p><div class="feed" id="g-feed"></div>';
      else if (m.ph === "play") { st.turn = m.turn; if (m.ev) note(m.ev); else render(); }
    } else if (m.t === "mpg_o") {
      st.over = true;
      st.enemyShips = isA ? m.shipsB : m.shipsA;
      if (m.ev) note(m.ev); else render();
      render();
      mpFinish(body, mpgKind(m.winner), 80);
    }
  };
  body.innerHTML = '<p class="hint">...</p>';
}

/* ============================================================
   CHIP CHALLENGE
   Each player has their OWN plate of 16 chips. You secretly poison
   3 chips on the OTHER player's plate. Then you take turns eating
   one chip from your own plate. Eat all 3 chips your opponent
   poisoned before they do and you lose.
   ============================================================ */
var CHIP_N = 4;
var CHIP_TOTAL = CHIP_N * CHIP_N;

function chipPickUI(box, who, onLock) {
  var sel = [];
  function paint() {
    var cls = {}, txt = {}, i;
    for (i = 0; i < sel.length; i++) { cls[sel[i]] = "gx-sel"; txt[sel[i]] = "☠"; }
    var fillTxt = {};
    for (i = 0; i < CHIP_TOTAL; i++) fillTxt[i] = txt[i] || "●";
    box.innerHTML = '<p class="hint">' + esc(t("chipPick", { p: who, n: sel.length })) + "</p>" +
      '<div id="chip-pick">' + gxGrid(CHIP_N, cls, fillTxt, "gx-chip") + "</div>" +
      '<div class="mp-row"><button class="btn" id="chip-go" type="button"' + (sel.length === 3 ? "" : " disabled") + ">" +
      esc(t("mpsLock")) + "</button></div>";
    gxBind(box, "#chip-pick", function (idx) {
      var at = sel.indexOf(idx);
      if (at !== -1) sel.splice(at, 1);
      else if (sel.length < 3) sel.push(idx);
      paint();
    });
    document.getElementById("chip-go").onclick = function () { if (sel.length === 3) onLock(sel.slice()); };
  }
  paint();
}

/* paint a plate: eaten = {idx: 0 safe | 1 poisoned}; marks = my poison choices (shown on the opponent plate) */
function chipPlateHtml(eaten, marks, clickable) {
  var cls = {}, txt = {}, i;
  for (i = 0; i < CHIP_TOTAL; i++) {
    if (eaten[i] === 1) { cls[i] = "gx-hit"; txt[i] = "☠"; }
    else if (eaten[i] === 0) { cls[i] = "gx-eaten"; txt[i] = "✓"; }
    else { txt[i] = (marks && marks.indexOf(i) !== -1) ? "☠?" : "●"; if (marks && marks.indexOf(i) !== -1) cls[i] = "gx-mark"; }
  }
  return gxGrid(CHIP_N, cls, txt, "gx-chip" + (clickable ? " gx-live" : ""));
}

/* ---------- Chip Challenge vs computer ---------- */
function viewChips() {
  var body = mountPanel("chipName");
  var st = { myPoison: null, botPoison: null, myEaten: {}, botEaten: {}, myStrikes: 0, botStrikes: 0, turn: true, over: false };

  function randomPoison() {
    var all = [], i;
    for (i = 0; i < CHIP_TOTAL; i++) all.push(i);
    shuffle(all);
    return all.slice(0, 3);
  }
  function start() {
    body.innerHTML = '<p class="hint">' + esc(t("chipIntro", { p: t("botName") })) + '</p><div id="chip-box"></div>';
    chipPickUI(document.getElementById("chip-box"), t("botName"), function (sel) {
      st.botPoison = sel;               /* poison on the computer's plate */
      st.myPoison = randomPoison();     /* poison on YOUR plate */
      render();
    });
  }
  function render() {
    var kf = document.getElementById("g-feed");
    var keep = kf ? kf.innerHTML : "";
    body.innerHTML =
      '<p class="hint">' + esc(st.over ? "" : (st.turn ? t("mpYourTurn") : t("tttThinking"))) + "</p>" +
      '<div class="gx-pair">' +
        '<div><div class="hint">' + esc(t("chipYourPlate")) + " - " + esc(t("chipStrikes", { n: st.myStrikes })) + "</div>" +
          '<div id="chip-mine">' + chipPlateHtml(st.myEaten, null, !st.over && st.turn) + "</div></div>" +
        '<div><div class="hint">' + esc(t("chipOppPlate", { p: t("botName") })) + " - " + esc(t("chipStrikes", { n: st.botStrikes })) + "</div>" +
          chipPlateHtml(st.botEaten, st.botPoison, false) + "</div>" +
      "</div>" +
      '<div class="feed" id="g-feed">' + keep + "</div>";
    if (!st.over && st.turn) gxBind(body, "#chip-mine", eat);
  }
  function eat(idx) {
    if (st.over || !st.turn || st.myEaten[idx] !== undefined) return;
    var bad = st.myPoison.indexOf(idx) !== -1 ? 1 : 0;
    st.myEaten[idx] = bad;
    st.myStrikes += bad;
    st.turn = false;
    render();
    feedLine(body, t("chipAte", { who: t("bjYou"), r: bad ? t("chipPoison") : t("chipSafe") }), bad ? "bad" : "good");
    if (st.myStrikes >= 3) { finish(false); return; }
    setTimeout(botEat, 650);
  }
  function botEat() {
    if (st.over) return;
    var free = [], i;
    for (i = 0; i < CHIP_TOTAL; i++) if (st.botEaten[i] === undefined) free.push(i);
    var idx = free[Math.floor(Math.random() * free.length)];
    var bad = st.botPoison.indexOf(idx) !== -1 ? 1 : 0;
    st.botEaten[idx] = bad;
    st.botStrikes += bad;
    st.turn = true;
    render();
    feedLine(body, t("chipAte", { who: t("botName"), r: bad ? t("chipPoison") : t("chipSafe") }), bad ? "good" : "");
    if (st.botStrikes >= 3) finish(true);
  }
  function finish(won) {
    st.over = true;
    render();
    if (won) {
      var p = award(40);
      feedLine(body, t("youWin"), "good");
      feedLine(body, t("prizeWon", { n: p }), "gold");
      prizeToast(p);
      updateHUD();
    } else feedLine(body, t("computerWins"), "bad");
    againBtn(body, function () { viewChips(); });
  }
  start();
}

/* ---------- Chip Challenge multiplayer ---------- */
MPG.chip = {
  start: function (match) {
    match.s = { ph: "setup", poison: {}, eaten: {}, strikes: {}, turn: null };
    match.s.eaten[match.a] = {}; match.s.eaten[match.b] = {};
    match.s.strikes[match.a] = 0; match.s.strikes[match.b] = 0;
    mpgSend(match, { ph: "setup" });
  },
  onMsg: function (match, id, m) {
    var s = match.s;
    if (s.ph === "setup") {
      var p = m.poison;
      if (!p || s.poison[id] || p.length !== 3) return;
      var seen = {}, ok = true;
      for (var i = 0; i < 3; i++) {
        if (typeof p[i] !== "number" || p[i] < 0 || p[i] >= CHIP_TOTAL || seen[p[i]]) ok = false;
        seen[p[i]] = true;
      }
      if (!ok) { mpDeliver(id, { t: "mpg_s", ph: "setup", err: true }); return; }
      s.poison[id] = p.slice();          /* poison on the OTHER player's plate */
      mpDeliver(id, { t: "mpg_s", ph: "wait" });
      if (s.poison[match.a] && s.poison[match.b]) {
        s.ph = "play";
        s.turn = match.a;
        mpgSend(match, { ph: "play", turn: s.turn, ev: null });
      }
      return;
    }
    if (s.turn !== id || typeof m.eat !== "number" || m.eat < 0 || m.eat >= CHIP_TOTAL) return;
    if (s.eaten[id][m.eat] !== undefined) return;
    var other = mpgOther(match, id);
    var bad = s.poison[other].indexOf(m.eat) !== -1 ? 1 : 0;
    s.eaten[id][m.eat] = bad;
    s.strikes[id] += bad;
    var ev = { by: id, idx: m.eat, bad: bad, strikes: s.strikes[id] };
    if (s.strikes[id] >= 3) {
      mpgOver(match, other, { ev: ev, pa: s.poison[match.a], pb: s.poison[match.b] });
      return;
    }
    s.turn = other;
    mpgSend(match, { ph: "play", turn: s.turn, ev: ev });
  },
  view: function () { viewMPChips(); }
};

function viewMPChips() {
  var body = mountPanel("chipName");
  var opp = MP.match ? MP.match.opp : "?";
  var isA = MP.match && MP.match.role === "A";
  var st = { myPoison: null, mine: {}, theirs: {}, ms: 0, ts: 0, turn: null, over: false };

  function setup(err) {
    body.innerHTML = '<p class="hint" style="color:#ff6b6b">' + (err ? esc(t("mpsBad")) : "") + "</p>" +
      '<p class="hint">' + esc(t("chipIntro", { p: opp })) + '</p><div id="chip-box"></div>';
    chipPickUI(document.getElementById("chip-box"), opp, function (sel) {
      st.myPoison = sel;
      mpSendMsg({ t: "mpg", poison: sel });
    });
  }
  function render() {
    var kf = document.getElementById("g-feed");
    var keep = kf ? kf.innerHTML : "";
    var mine = !st.over && st.turn === MP.selfId;
    body.innerHTML = '<p class="hint">' + esc(st.over ? "" : (mine ? t("mpYourTurn") : t("mpWaitTurn"))) + " - vs " + esc(opp) + "</p>" +
      '<div class="gx-pair">' +
        '<div><div class="hint">' + esc(t("chipYourPlate")) + " - " + esc(t("chipStrikes", { n: st.ms })) + "</div>" +
          '<div id="chip-mine">' + chipPlateHtml(st.mine, null, mine) + "</div></div>" +
        '<div><div class="hint">' + esc(t("chipOppPlate", { p: opp })) + " - " + esc(t("chipStrikes", { n: st.ts })) + "</div>" +
          chipPlateHtml(st.theirs, st.myPoison, false) + "</div>" +
      "</div>" +
      '<div class="feed" id="g-feed">' + keep + "</div>";
    if (mine) gxBind(body, "#chip-mine", function (idx) {
      if (st.mine[idx] !== undefined || st.turn !== MP.selfId) return;
      st.turn = null;
      mpSendMsg({ t: "mpg", eat: idx });
    });
  }
  function note(ev) {
    if (!ev) return;
    var me = ev.by === MP.selfId;
    if (me) { st.mine[ev.idx] = ev.bad; st.ms = ev.strikes; }
    else { st.theirs[ev.idx] = ev.bad; st.ts = ev.strikes; }
    render();
    feedLine(body, t("chipAte", { who: me ? t("bjYou") : opp, r: ev.bad ? t("chipPoison") : t("chipSafe") }),
      ev.bad ? (me ? "bad" : "good") : "");
  }
  MP.onGame = function (m) {
    if (!MP.match) return;
    if (m.t === "mpg_s") {
      if (m.ph === "setup") setup(m.err);
      else if (m.ph === "wait") body.innerHTML = '<p class="hint">' + esc(t("mpsWaitSet", { p: opp })) + '</p><div class="feed" id="g-feed"></div>';
      else if (m.ph === "play") { st.turn = m.turn; if (m.ev) note(m.ev); else render(); }
    } else if (m.t === "mpg_o") {
      st.over = true;
      if (m.ev) note(m.ev); else render();
      mpFinish(body, mpgKind(m.winner), 50);
    }
  };
  body.innerHTML = '<p class="hint">...</p>';
}

/* ---------- add both games to the menu (just before the Point Shop) ---------- */
(function () {
  var at = GAMES.length;
  for (var i = 0; i < GAMES.length; i++) if (GAMES[i].view === viewShop) { at = i; break; }
  GAMES.splice(at, 0,
    { icon: "🚢", name: "bsName", desc: "bsDesc", view: viewBattleship, mp: "bs" },
    { icon: "☠", name: "chipName", desc: "chipDesc", view: viewChips, mp: "chip" });
})();

try {
  if (typeof currentView !== "undefined" && currentView === renderMenu) renderMenu();
} catch (e) {}

/* ==== admin.js ==== */
/* ============================================================
   kocik's arcade - ADMIN EXTRAS (loaded last)
   - infinite points + cheats in the admin panel
   - room moderation for the HOST: kick, ban (chosen duration),
     troll with points (give / take)
   - every player you mess with stays on the main menu as an entry
     you can open again (even when they are offline: bans and
     points are queued until they come back)
   Only works while the admin code is unlocked.
   ============================================================ */

var ADM = { roster: {}, loaded: false };

/* ---------- roster (players you messed with) ---------- */
function admKey(n) { return String(n || "").toLowerCase(); }
function admLoad() {
  if (ADM.loaded) return;
  ADM.loaded = true;
  try { ADM.roster = JSON.parse(localStorage.getItem("kac_adm_roster") || "{}") || {}; } catch (e) { ADM.roster = {}; }
}
function admSave() {
  try { localStorage.setItem("kac_adm_roster", JSON.stringify(ADM.roster)); } catch (e) {}
}
function admTouch(name) {
  admLoad();
  var k = admKey(name);
  if (!ADM.roster[k]) ADM.roster[k] = { name: name, until: 0, pending: 0 };
  admSave();
  return ADM.roster[k];
}
function admPlayer(name) {
  if (!MP.isHost) return null;
  var k = admKey(name);
  for (var i = 0; i < MP.players.length; i++) {
    if (MP.players[i].id !== MP.selfId && admKey(MP.players[i].name) === k) return MP.players[i];
  }
  return null;
}
function admStatus(name) {
  var p = admPlayer(name);
  if (!p) return "offline";
  return p.status === "playing" ? "playing" : "lobby";
}
function admFmt(ms) {
  var s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (sec < 10 ? "0" : "") + sec;
}

/* ---------- host actions ---------- */
function admGive(name, n) {
  var r = admTouch(name), p = admPlayer(name);
  if (p) mpDeliver(p.id, { t: "adm", op: "points", n: n });
  else r.pending += n;
  admSave();
}
function admBan(name, mins) {
  var r = admTouch(name), p = admPlayer(name);
  r.until = new Date().getTime() + mins * 60000;
  admSave();
  if (p) mpDeliver(p.id, { t: "adm", op: "ban", ms: mins * 60000 });
}
function admUnban(name) {
  var r = admTouch(name), p = admPlayer(name);
  r.until = 0;
  admSave();
  if (p) mpDeliver(p.id, { t: "adm", op: "unban" });
}
function admKick(name) {
  admTouch(name);
  var p = admPlayer(name);
  if (p) mpHostRemove(p.id, true);
}
function admForget(name) {
  admLoad();
  delete ADM.roster[admKey(name)];
  admSave();
}
/* hooks called from mp.js */
function admOnKick(id) {
  if (!adminUnlocked()) return;
  for (var i = 0; i < MP.players.length; i++) if (MP.players[i].id === id) admTouch(MP.players[i].name);
}
function admOnJoin(id, name) {
  admLoad();
  var r = ADM.roster[admKey(name)];
  if (!r) return;
  var now = new Date().getTime();
  if (r.until > now) mpDeliver(id, { t: "adm", op: "ban", ms: r.until - now });
  if (r.pending) { mpDeliver(id, { t: "adm", op: "points", n: r.pending }); r.pending = 0; admSave(); }
}
function admIsBanned(id) {
  if (!MP.isHost) return false;
  admLoad();
  for (var i = 0; i < MP.players.length; i++) {
    if (MP.players[i].id === id) {
      var r = ADM.roster[admKey(MP.players[i].name)];
      if (r && r.until > new Date().getTime()) {
        mpDeliver(id, { t: "adm", op: "ban", ms: r.until - new Date().getTime() });
        return true;
      }
    }
  }
  return false;
}

/* ---------- client: receive commands from the host ---------- */
function admBanLeft() {
  var u = 0;
  try { u = parseInt(localStorage.getItem("kac_ban_until"), 10) || 0; } catch (e) {}
  var left = u - new Date().getTime();
  if (left <= 0) {
    if (u) { try { localStorage.removeItem("kac_ban_until"); } catch (e2) {} }
    return 0;
  }
  return left;
}
function admApplyCmd(m) {
  if (typeof adminUnlocked === "function" && adminUnlocked()) {
    toast("(admin) host tried: " + m.op + (m.n ? " " + m.n : "") + " - ignored");
    return;
  }
  if (m.op === "points" && typeof m.n === "number") {
    var n = Math.floor(m.n);
    if (typeof MPD !== "undefined" && MPD.active && MPD.snapshot) MPD.snapshot.points = Math.max(0, MPD.snapshot.points + n);
    else save.points = Math.max(0, save.points + n);
    persist();
    updateHUD();
    toast(n >= 0 ? t("admGotPoints", { n: n }) : t("admLostPoints", { n: -n }));
    if (currentView === renderMenu) renderMenu();
  } else if (m.op === "ban" && typeof m.ms === "number") {
    try { localStorage.setItem("kac_ban_until", String(new Date().getTime() + m.ms)); } catch (e) {}
    toast(t("admBanToast", { m: Math.max(1, Math.round(m.ms / 60000)) }));
    if (MP.match) { mpSendMsg({ t: "forfeit" }); }
    MP.match = null; MP.onGame = null; MP.queueGame = null;
    if (currentView !== renderMenu && currentView !== renderRoom) showView(MP.inRoom() ? renderRoom : renderMenu);
    else if (currentView === renderMenu) renderMenu();
  } else if (m.op === "unban") {
    try { localStorage.removeItem("kac_ban_until"); } catch (e2) {}
    toast(t("admUnbanToast"));
    if (currentView === renderMenu) renderMenu();
  }
}

/* banned players may only see the menu, the room lobby and the shop */
var ADM_OK_KEYS = ["mpCreate", "mpJoin", "mpRoomLobby", "mpMatchmaking", "shopName", "admPlayer", "admBanned"];
(function () {
  var _mount = mountPanel;
  mountPanel = function (key) {
    if (admBanLeft() > 0 && ADM_OK_KEYS.indexOf(key) === -1) {
      var b = _mount("admBanned");
      var tick = function () {
        var el = document.getElementById("adm-ban-left");
        if (!el) return false;
        var left = admBanLeft();
        if (left <= 0) { showView(renderMenu); return false; }
        el.textContent = t("admBannedMsg", { t: admFmt(left) });
        return true;
      };
      b.innerHTML = '<p class="hint" id="adm-ban-left"></p>';
      tick();
      var iv = setInterval(function () { if (!tick()) clearInterval(iv); }, 1000);
      return document.createElement("div");      /* the game writes into nothing */
    }
    return _mount(key);
  };
})();

function admBanBanner() {
  var left = admBanLeft();
  if (left <= 0) return "";
  return '<div class="room-bar" style="border-color:#ff4d4d;color:#ff6b6b"><b>' +
    esc(t("admBanBanner", { t: admFmt(left) })) + "</b></div>";
}

/* ---------- main menu: roster entries ---------- */
function admMenuExtras() {
  if (typeof adminUnlocked !== "function" || !adminUnlocked()) return "";
  admLoad();
  var keys = [], k;
  for (k in ADM.roster) keys.push(k);
  if (!keys.length) return "";
  var h = '<div class="term-note" style="margin-top:10px">// players you messed with (click to open)</div>';
  for (var i = 0; i < keys.length; i++) {
    var r = ADM.roster[keys[i]], st = admStatus(r.name);
    var tag = st === "offline" ? "offline" : (st === "playing" ? "in game" : "in menu");
    if (r.until > new Date().getTime()) tag += " - BANNED";
    h += '<div class="term-item" data-adm="' + esc(r.name) + '" role="button" tabindex="0">' +
      '<span class="term-num">*)</span><span class="term-label">' + esc(r.name) + "</span>" +
      '<span class="lead" aria-hidden="true"></span><span class="term-tag">' + esc(tag) + "</span></div>";
  }
  return h;
}

/* ---------- player control screen ---------- */
function admPlayerPanel(name) {
  admTouch(name);
  var body = mountPanel("admPlayer");
  var h2 = document.querySelector(".game-title");
  if (h2) h2.textContent = "Player: " + name;
  body.innerHTML =
    '<p class="hint" id="adm-pl-status"></p>' +
    '<p class="hint" id="adm-pl-note"></p>' +
    '<div class="adm-sect">points (troll)</div>' +
    '<div class="mp-row"><input class="num-input" id="adm-pl-n" type="number" value="500" min="1">' +
      '<button class="btn small" id="adm-pl-give" type="button">GIVE</button>' +
      '<button class="btn small" id="adm-pl-take" type="button">TAKE</button></div>' +
    '<div class="adm-sect">ban (cannot play anything)</div>' +
    '<div class="mp-row"><input class="num-input" id="adm-pl-min" type="number" value="5" min="1"> <span class="hint">minutes</span>' +
      '<button class="btn small" id="adm-pl-ban" type="button">BAN</button>' +
      '<button class="btn small alt" id="adm-pl-unban" type="button">UNBAN</button></div>' +
    '<div class="adm-sect">other</div>' +
    '<div class="mp-row"><button class="btn small" id="adm-pl-kick" type="button">KICK FROM ROOM</button>' +
      '<button class="btn small ghost" id="adm-pl-forget" type="button">REMOVE FROM LIST</button></div>';

  function num(id) { var v = parseInt(document.getElementById(id).value, 10); return isNaN(v) || v < 1 ? 0 : v; }
  function refresh() {
    var st = admStatus(name), r = ADM.roster[admKey(name)];
    var el = document.getElementById("adm-pl-status");
    if (!el) return false;
    var ban = r && r.until > new Date().getTime() ? "  |  BANNED " + admFmt(r.until - new Date().getTime()) + " left" : "";
    var pend = r && r.pending ? "  |  queued points: " + r.pending : "";
    el.textContent = (st === "offline" ? "OFFLINE" : (st === "playing" ? "IN A GAME" : "IN THE MENU")) + ban + pend;
    var busy = st === "playing";
    document.getElementById("adm-pl-give").disabled = busy;
    document.getElementById("adm-pl-take").disabled = busy;
    document.getElementById("adm-pl-ban").disabled = busy;
    document.getElementById("adm-pl-kick").disabled = st === "offline";
    document.getElementById("adm-pl-note").textContent = busy ? "In a game - wait until they are back in the menu (kick still works)." :
      (st === "offline" ? "Offline - points and bans are queued and apply when they rejoin." : "");
    return true;
  }
  document.getElementById("adm-pl-give").onclick = function () { var n = num("adm-pl-n"); if (n) { admGive(name, n); toast("Gave " + n + " to " + name); refresh(); } };
  document.getElementById("adm-pl-take").onclick = function () { var n = num("adm-pl-n"); if (n) { admGive(name, -n); toast("Took " + n + " from " + name); refresh(); } };
  document.getElementById("adm-pl-ban").onclick = function () { var m = num("adm-pl-min"); if (m) { admBan(name, m); toast(name + " banned for " + m + " min"); refresh(); } };
  document.getElementById("adm-pl-unban").onclick = function () { admUnban(name); toast(name + " unbanned"); refresh(); };
  document.getElementById("adm-pl-kick").onclick = function () { admKick(name); toast(name + " kicked"); refresh(); };
  document.getElementById("adm-pl-forget").onclick = function () { admForget(name); showView(renderMenu); };
  refresh();
  var iv = setInterval(function () { if (!refresh()) clearInterval(iv); }, 1000);
}

/* ---------- admin panel: cheats + room section ---------- */
var ADM_ALL_ITEMS = ["extra_guess", "helmet", "banner", "clover", "calc", "clock", "paddle", "detector", "ball", "tip"];

function admBuildExtra(el) {
  var h = '<div class="adm-sect">infinite points</div>' +
    '<div class="adm-row"><button class="btn small" id="adm-inf" type="button">INFINITE: ' + (save.inf ? "ON" : "OFF") + "</button>" +
    '<button class="btn small" id="adm-p1k" type="button">+1,000</button>' +
    '<button class="btn small" id="adm-p1m" type="button">+1,000,000</button></div>' +
    '<div class="adm-sect">cheats</div>' +
    '<div class="adm-row">' +
    '<button class="btn small" id="adm-unl" type="button">UNLOCK SECRET GAMES</button>' +
    '<button class="btn small" id="adm-items" type="button">ALL SHOP ITEMS</button>' +
    '<button class="btn small" id="adm-daily" type="button">RESET DAILY BONUS</button>' +
    '<button class="btn small" id="adm-chess" type="button">CHESS BEST-MOVE: ' + (save.cheatChess ? "ON" : "OFF") + "</button></div>" +
    '<div class="adm-sect">room players</div><div id="adm-room"></div>';
  el.innerHTML = h;

  function again() { persist(); updateHUD(); var p = document.getElementById("admin-panel"); if (p && adminOpen) buildAdminPanel(p); if (currentView === renderMenu) renderMenu(); }
  document.getElementById("adm-inf").onclick = function () {
    if (!save.inf) { save.infBackup = save.points; save.points = 1e12; save.inf = true; toast("Infinite points ON"); }
    else { save.points = typeof save.infBackup === "number" ? save.infBackup : 100; save.inf = false; toast("Infinite points off"); }
    again();
  };
  document.getElementById("adm-p1k").onclick = function () { credit(1000); toast("+1,000"); again(); };
  document.getElementById("adm-p1m").onclick = function () { credit(1000000); toast("+1,000,000"); again(); };
  document.getElementById("adm-unl").onclick = function () { try { localStorage.setItem("kac_bonus", "1"); } catch (e) {} toast("Secret games unlocked"); again(); };
  document.getElementById("adm-items").onclick = function () { save.items = ADM_ALL_ITEMS.slice(); toast("All shop items owned"); again(); };
  document.getElementById("adm-daily").onclick = function () { save.lastBonus = ""; toast("Daily bonus reset - reload to claim it"); again(); };
  document.getElementById("adm-chess").onclick = function () { save.cheatChess = !save.cheatChess; toast("Chess best-move " + (save.cheatChess ? "ON (button in chess)" : "off")); again(); };

  var room = document.getElementById("adm-room");
  if (!MP.inRoom()) room.innerHTML = '<span class="adm-note">not in a room - create one to moderate players</span>';
  else if (!MP.isHost) room.innerHTML = '<span class="adm-note">only the room HOST can moderate</span>';
  else {
    var rows = "", i, any = false;
    for (i = 0; i < MP.players.length; i++) {
      var p = MP.players[i];
      if (p.id === MP.selfId) continue;
      any = true;
      rows += '<div class="adm-row" style="margin:4px 0"><span style="min-width:110px;color:#fff">' + esc(p.name) +
        '</span><span class="adm-note">' + (p.status === "playing" ? "in game" : "in menu") + "</span>" +
        '<button class="btn small" data-mess="' + esc(p.name) + '" type="button">MESS</button>' +
        '<button class="btn small ghost" data-akick="' + esc(p.name) + '" type="button">KICK</button></div>';
    }
    room.innerHTML = any ? rows : '<span class="adm-note">nobody else is in the room</span>';
    var bs = room.getElementsByClassName("btn");
    for (i = 0; i < bs.length; i++) {
      (function (b) {
        if (b.getAttribute("data-mess")) b.onclick = function () { admPlayerPanel(b.getAttribute("data-mess")); };
        if (b.getAttribute("data-akick")) b.onclick = function () { admKick(b.getAttribute("data-akick")); buildAdminPanel(document.getElementById("admin-panel")); };
      })(bs[i]);
    }
  }
}

/* --- extra MP i18n (appended) --- */
I18N.en.mpMemRule = "shared board - flip two, keep pairs. miss passes the turn. most pairs wins";
I18N.en.mpMemScore = "you {a} - {b} opponent";
I18N.en.mpMemOppMatch = "opponent matched a pair!";
I18N.en.mpMemMiss = "no match";
I18N.en.mpMemWinPairs = "you took more pairs!";
I18N.en.mpMemLosePairs = "opponent took more pairs";
I18N.en.mpHiloRule = "same card - both guess higher or lower. more rights wins";
I18N.en.mpHiloScore = "round {r}/{m} - you {a} - {b} opponent";
I18N.en.mpHiloPick = "pick higher or lower";
I18N.en.mpHiloRound = "was {n} - you {a} opponent {b}";
I18N.en.mpMathRule = "10 shared questions - most correct wins";
I18N.en.mpMathScore = "question {q}/{t} - you {a} - {b} opponent";
I18N.en.mpMathAnswer = "type your answer";
I18N.en.mpMathRound = "answer was {ans} - you {a} opponent {b}";
I18N.en.mpWamRule = "hit the mole! most hits wins";
I18N.en.mpWamScore = "you {a} - {b} opponent - {n}/{m}";
I18N.pl.mpMemRule = "wspólna plansza - odwróć dwie, trzymaj pary. pudło = tura dla rivala. najwięcej par wygrywa";
I18N.pl.mpMemScore = "ty {a} - {b} rival";
I18N.pl.mpMemOppMatch = "rival znalazł parę!";
I18N.pl.mpMemMiss = "brak pary";
I18N.pl.mpMemWinPairs = "wziąłeś więcej par!";
I18N.pl.mpMemLosePairs = "rival wziął więcej par";
I18N.pl.mpHiloRule = "ta sama karta - obaj zgadujecie wyższa/niższa. więcej poprawnych wygrywa";
I18N.pl.mpHiloScore = "runda {r}/{m} - ty {a} - {b} rival";
I18N.pl.mpHiloPick = "wybierz wyższa lub niższa";
I18N.pl.mpHiloRound = "było {n} - ty {a} rival {b}";
I18N.pl.mpMathRule = "10 wspólnych pytań - najwięcej poprawnych wygrywa";
I18N.pl.mpMathScore = "pytanie {q}/{t} - ty {a} - {b} rival";
I18N.pl.mpMathAnswer = "wpisz odpowiedź";
I18N.pl.mpMathRound = "odpowiedź to {ans} - ty {a} rival {b}";
I18N.pl.mpWamRule = "uderz kreta! najwięcej trafień wygrywa";
I18N.pl.mpWamScore = "ty {a} - {b} rival - {n}/{m}";
