Projectdocumentatie – StudyFlow




Inleiding
StudyFlow is een mobiele studieplanner waarmee studenten hun schoolwerk, opdrachten, deadlines en studietijd overzichtelijk op één plek kunnen beheren. De applicatie is ontworpen met een mobiele uitstraling, zodat deze vooral prettig werkt op een smartphone. De interface heeft een donkere vormgeving met rode accenten, waardoor belangrijke onderdelen goed opvallen en de applicatie een herkenbare uitstraling krijgt.
Het belangrijkste doel van StudyFlow is om studenten meer structuur te geven tijdens hun schoolperiode. Door opdrachten, deadlines, prioriteiten en voortgang bij te houden, kan een student beter bepalen welk werk aandacht nodig heeft.
Voor de ontwikkeling is gebruikgemaakt van React. De applicatie bewaart gegevens automatisch in de lokale browseropslag. Hierdoor is het niet nodig om een account aan te maken en blijven ingevoerde opdrachten behouden wanneer de applicatie wordt afgesloten of opnieuw wordt geopend.
In deze documentatie worden de verschillende ontwikkelfases besproken. Per fase wordt uitgelegd wat het doel was, welke functies zijn ontwikkeld, hoe de code werkt en wat het uiteindelijke resultaat is.
________________________________________



Fase 1: Concept, opzet en eerste kennismaking (8 – 9 oktober 2026)
Doel van deze fase
Het doel van de eerste fase was om een duidelijk idee te ontwikkelen voor StudyFlow en een werkende basis voor het project op te zetten. Daarnaast was dit de eerste kennismaking met React en het bouwen van een interactieve webapplicatie.
Wat is er gedaan?
Eerst is onderzocht welke functies een student nodig heeft om schoolwerk goed te organiseren. Hieruit kwamen verschillende onderdelen naar voren: schoolvakken beheren, opdrachten toevoegen, deadlines instellen, opdrachten afronden en de voortgang bekijken.
Vervolgens is een nieuw React-project aangemaakt. Hiermee kon de applicatie lokaal op de computer worden geopend en getest. Ook is een hulpmiddel ingesteld dat tijdens het programmeren mogelijke fouten controleert.
Om de basisprincipes van React te begrijpen, is begonnen met een eenvoudig oefenscherm. Dit scherm bevatte de titel StudyFlow, een teller en een knop waarmee het getal steeds met één werd verhoogd.
Daarnaast is een voorbeeldontwerp bekeken dat bestond uit een beginscherm met een kalender en takenlijst en een apart scherm om opdrachten toe te voegen.
Hoe werkt de code?
De applicatie begint met een HTML-pagina waaraan React wordt gekoppeld. React gebruikt vervolgens een hoofdonderdeel om de inhoud van de applicatie op het scherm te plaatsen.
Binnen dit hoofdonderdeel werd een stukje tijdelijk geheugen aangemaakt. Hierin werd het aantal afgeronde opdrachten bijgehouden. De knop was gekoppeld aan een functie die deze waarde veranderde.
Wanneer de gebruiker op de knop klikte, werd het geheugen bijgewerkt. React merkte deze verandering automatisch op en tekende het scherm opnieuw.
Resultaat
Er stond een werkende basisversie van StudyFlow op de computer. Daarnaast was er meer inzicht ontstaan in de samenwerking tussen React, gebruikersacties en gegevens die tijdelijk worden opgeslagen.
________________________________________




Fase 2: Projectplan en veiligstellen van het werk (6 november 2026)
Doel van deze fase
Voordat de daadwerkelijke ontwikkeling verderging, moest duidelijk worden welke functies de applicatie nodig had en hoe het project opgebouwd zou worden. Ook was het belangrijk om het werk veilig op te slaan.
Wat is er gedaan?
Er is een projectplan opgesteld waarin de doelgroep, belangrijkste functies, ontwerpkeuzes en ontwikkelstappen zijn vastgelegd. De doelgroep bestaat uit studenten die hun schoolwerk voornamelijk via een smartphone willen beheren.
Ook is bepaald welke gegevens bij een schoolvak en opdracht horen.
Een schoolvak krijgt een uniek nummer en een naam. Een opdracht bevat een uniek nummer, het bijbehorende vak, een titel, een omschrijving, een deadline en een status. De status geeft aan of een opdracht nog openstaat of al is afgerond.
Daarnaast is het project gekoppeld aan GitHub. Hierdoor bestaat er een online back-up van de projectbestanden en kunnen eerdere versies worden teruggevonden.
Hoe werkt de code?
In deze fase is de bestaande React-code grotendeels ongewijzigd gebleven. De nadruk lag op de projectstructuur, documentatie en voorbereiding.
GitHub wordt gebruikt voor versiebeheer. Hiermee kunnen wijzigingen worden opgeslagen en kan worden teruggekeken naar eerdere versies. Via configuratiebestanden wordt bepaald welke bestanden wel en niet naar de online repository worden verstuurd.
Resultaat
Er ontstond een duidelijk ontwikkelplan met een vaste gegevensstructuur. Ook was het project veilig opgeslagen, waardoor verdere ontwikkeling overzichtelijker en betrouwbaarder kon plaatsvinden.
________________________________________




Fase 3: Het eerste echte beginscherm en werkende opdrachten
Doel van deze fase
Het oefenscherm moest worden vervangen door een daadwerkelijk bruikbaar beginscherm waarop studenten hun opdrachten konden bekijken en beheren.
Wat is er gedaan?
Het ontwerp werd aangepast naar een mobiele indeling. Bovenaan kwam de huidige maand te staan, gevolgd door een weekoverzicht met zeven dagen. Daaronder werden de opdrachten weergegeven.
Ook werd een grote ronde plusknop toegevoegd waarmee nieuwe opdrachten aangemaakt konden worden.
Een belangrijke uitbreiding was het zelf beheren van schoolvakken. Gebruikers konden vakken toevoegen, aanpassen en verwijderen.
Daarnaast werden echte opdrachten geïntroduceerd. Iedere opdracht kon worden afgevinkt wanneer deze klaar was. Bovenaan het scherm werd automatisch bijgehouden hoeveel opdrachten afgerond waren.
Hoe werkt de code?
De applicatie gebruikt nu een lijst met opdrachten in plaats van één afzonderlijk getal. Iedere opdracht heeft eigen gegevens, waaronder een uniek identificatienummer, titel, vak, deadline en status.
React loopt door deze lijst heen en maakt voor iedere opdracht automatisch een afzonderlijke kaart aan.
Wanneer een gebruiker een opdracht afvinkt, zoekt een functie de juiste opdracht op basis van het unieke nummer. Vervolgens wordt alleen de status van die opdracht aangepast.
De voortgangsteller berekent hoeveel opdrachten afgerond zijn en vergelijkt dit met het totale aantal opdrachten.
Resultaat
Er ontstond een eerste bruikbare versie van StudyFlow. Studenten konden opdrachten bekijken, beheren en afronden. Ook werd de voortgang automatisch bijgehouden.
________________________________________




Fase 4: Eigen uitstraling, vrij plannen en een uitschuifbaar toevoegscherm
Doel van deze fase
De applicatie moest een eigen visuele identiteit krijgen. Daarnaast moest het mogelijk worden om opdrachten op iedere gewenste datum in te plannen.
Wat is er gedaan?
De vormgeving werd aangepast naar een donkere stijl met een zwarte achtergrond en rode accenten. Deze kleuren zorgen voor een duidelijk onderscheid tussen de achtergrond en belangrijke bedieningselementen.
De kalender werd uitgebreid met maand- en weeknavigatie. Hierdoor kunnen gebruikers vooruit- en terugbladeren en opdrachten voor toekomstige datums plannen.
Ook werd een rode stip toegevoegd die automatisch de huidige dag aangeeft.
Een belangrijke ontwerpverbetering was het uitschuifbare toevoegpaneel. Dit paneel verschijnt vanaf de onderkant van het scherm en neemt ongeveer twee derde van de beschikbare schermruimte in beslag.
Hierin kan de gebruiker een datum selecteren en de gegevens van een nieuwe opdracht invullen. Het hoofdscherm blijft hierdoor overzichtelijk.
Hoe werkt de code?
Voor de kalender zijn verschillende hulpfuncties ontwikkeld. Deze functies berekenen welke dagen bij een bepaalde week horen, bouwen maandkalenders op en zetten datums om naar leesbare Nederlandse namen.
Daarnaast gebruikt de applicatie verschillende geheugenonderdelen. Hiermee worden onder andere de huidige datum, geselecteerde datum, kalenderweergave en zichtbaarheid van het toevoegpaneel bijgehouden.
Ook is een automatische middernachtcontrole toegevoegd. Hiermee wordt gecontroleerd wanneer de datum verandert, zodat de rode markering van vandaag automatisch naar de juiste dag verschuift.
De opdrachten worden daarnaast gefilterd en gesorteerd. Wanneer een gebruiker één dag selecteert, worden alleen de opdrachten van die dag weergegeven. In de volledige weergave worden alle opdrachten op datum gesorteerd.
Resultaat
StudyFlow kreeg een eigen uitstraling en een uitgebreidere kalender. Het toevoegen van opdrachten werd eenvoudiger en het hoofdscherm bleef rustiger.
________________________________________




Fase 5: Mobiele bediening, 24-uurs tijden, jaaroverzicht en automatisch opslaan (18 november 2026)
Doel van deze fase
De applicatie moest prettiger aanvoelen op een smartphone. Ook moesten alle maanden en jaren toegankelijk worden en moesten ingevoerde gegevens behouden blijven.
Wat is er gedaan?
Het uitschuifpaneel kreeg een sleepbalk waarmee gebruikers het paneel naar beneden kunnen vegen om het te sluiten.
Daarnaast werden begin- en eindtijden toegevoegd. Deze worden weergegeven in de Nederlandse 24-uursnotatie. Hierdoor worden tijden zoals 14:30 gebruikt in plaats van Engelse AM- en PM-notaties.
Ook werd de bovenbalk aangepast. De eerdere datumknop werd vervangen door een plusknop waarmee direct een nieuwe opdracht toegevoegd kan worden.
Een andere belangrijke uitbreiding was het volledige jaaroverzicht. Door op de maandnaam te klikken, verschijnt een overzicht met alle twaalf maanden. Dagen waarop opdrachten gepland staan, worden aangegeven met stipjes.
Het selecteren van een ander jaar gebeurt via een speciale jaarkiezer. Hierbij kan ieder cijfer afzonderlijk worden aangepast.
Tot slot werd automatische opslag toegevoegd. Alle opdrachten en hun status worden voortaan in de browser bewaard.
Hoe werkt de code?
De veegbeweging wordt herkend door verschillende aanraak- en muisacties. De applicatie meet hoeveel afstand het paneel naar beneden wordt gesleept. Wanneer een bepaalde afstand of snelheid wordt bereikt, sluit het paneel. Anders beweegt het terug naar zijn oorspronkelijke positie.
Het tijdveld gebruikt eigen invoerlogica. Alleen cijfers en een dubbele punt worden toegestaan. De applicatie controleert of een ingevoerde tijd geldig is en voorkomt waarden boven 23:59.
Het jaaroverzicht maakt gebruik van de eerder ontwikkelde kalenderfuncties. Hierdoor kunnen twaalf maandkalenders automatisch worden opgebouwd.
Voor het opslaan wordt gebruikgemaakt van lokale browseropslag. Wanneer StudyFlow wordt geopend, controleert de applicatie eerst of er eerder gegevens zijn opgeslagen. Vervolgens worden deze automatisch geladen.
Wanneer een opdracht wordt toegevoegd of afgevinkt, wordt de bijgewerkte opdrachtenlijst opnieuw opgeslagen.
Resultaat
StudyFlow kreeg een uitgebreid kalender- en tijdsysteem, betere mobiele bediening en automatische opslag. De applicatie werd hierdoor geschikter voor dagelijks gebruik.
________________________________________




Fase 6: Prioriteiten, voortgang en studietijd (10 december 2026)
Doel van deze fase
In deze fase werd de functionaliteit van individuele opdrachten uitgebreid. Het doel was om niet alleen bij te houden wat er gedaan moet worden, maar ook hoeveel werk al is verricht en hoeveel tijd eraan besteed wordt.
Wat is er gedaan?
Iedere opdracht kreeg drie nieuwe mogelijkheden:
•	Prioriteit: Hoog, Gemiddeld of Laag.
•	Voortgang: Een percentage tussen 0% en 100%, instelbaar in stappen van 5%.
•	Studietijd: Zelf uren en minuten invullen of een timer gebruiken die gestart en gepauzeerd kan worden.
Daarnaast werd het mogelijk om bestaande opdrachten te bewerken. Het toevoegpaneel wordt hiervoor opnieuw geopend met de eerder ingevulde gegevens.
Ook zijn controles toegevoegd om te voorkomen dat begin- en eindtijden gelijk zijn of overlappen.
Hoe werkt de code?
Wanneer oudere opdrachten worden geladen, controleert de applicatie of de nieuwe eigenschappen aanwezig zijn. Ontbrekende waarden worden automatisch aangevuld.
De hoogste prioriteit van een bepaalde dag wordt gebruikt om de kleur van het kalenderstipje te bepalen.
Voor de studietimer geldt dat er maximaal één timer tegelijkertijd actief kan zijn. De timer telt iedere seconde op en slaat de bijgewerkte studietijd automatisch op.
Bij het bewerken van een opdracht worden de bestaande gegevens in het formulier geladen. Na het opslaan wordt uitsluitend de geselecteerde opdracht aangepast.
Ook de voortgangsbalk wordt direct bijgewerkt wanneer het percentage verandert.
Resultaat
StudyFlow kreeg meer mogelijkheden om individuele opdrachten te beheren. Studenten kunnen nu prioriteiten bepalen, hun voortgang volgen en precies bijhouden hoeveel tijd ze aan hun schoolwerk besteden.
________________________________________




Aanvullende ontwikkeling: Opnieuw ontworpen opdrachtkaart
De opdrachtkaart op het beginscherm is opnieuw ontworpen omdat de eerdere versie te druk oogde. Verschillende knoppen, labels en informatie stonden onder elkaar.
Na het vergelijken van drie verschillende ontwerpen is gekozen voor Variant C, genaamd Focus Rail.
De nieuwe kaart is ondergebracht in het bestand src/AssignmentCard.jsx.
De kaart bevat een rond vinkje om opdrachten af te ronden, een prioriteitsindicator, informatie over het vak en de planning en een menu voor bewerken en verwijderen.
Ook zijn een play- en pauseknop voor de studietimer, een voortgangsslider en een voortgangsbalk toegevoegd.
Wanneer een timer actief is, krijgt de kaart een subtiele rode rand. Afgeronde opdrachten blijven zichtbaar, maar worden gedimd en krijgen een doorgestreepte titel.
Deze aanpassingen zorgen ervoor dat belangrijke informatie sneller herkenbaar is en de bediening overzichtelijk blijft.
________________________________________




Aanvullende ontwikkeling: Afzonderlijke inleverdatum
Een opdracht heeft nu een eigen inleverdatum. Deze staat los van de datum waarop de student daadwerkelijk aan de opdracht werkt.
Op de opdrachtkaart wordt de inleverdatum duidelijk weergegeven. Bij het toevoegen of bewerken van een opdracht kan deze datum afzonderlijk worden gekozen.
Bestaande opdrachten gebruiken automatisch hun huidige geplande datum als inleverdatum, totdat de gebruiker deze aanpast.
Wanneer de inleverdatum verstreken is en de opdracht nog niet afgerond is, wordt de betreffende informatie rood weergegeven.
In de weekstrip, maandkalender en het jaaroverzicht worden inleverdatums aangegeven met paarse stippen. Hierdoor zijn geplande werkdagen en deadlines visueel van elkaar te onderscheiden.
________________________________________




Android Studio
Naast de ontwikkeling van de webapplicatie is Android Studio geïnstalleerd om StudyFlow ook als Android-applicatie te kunnen bouwen.
Hiermee is een volgende stap gezet richting het beschikbaar maken van StudyFlow als mobiele applicatie. De bestaande mobiele vormgeving en bediening vormen hiervoor de basis.
________________________________________




Samenvatting van de huidige status
StudyFlow is inmiddels uitgegroeid van een eenvoudig React-oefenproject tot een uitgebreide mobiele studieplanner.
De belangrijkste functies die momenteel werken zijn:
•	Een mobiel beginscherm met week-, maand- en jaaroverzicht.
•	Automatische markering van de huidige dag.
•	Een kalender waarin eenvoudig andere datums en jaren geselecteerd kunnen worden.
•	Een uitschuifbaar paneel voor het toevoegen en bewerken van opdrachten.
•	Het beheren van schoolvakken.
•	Opdrachten toevoegen, bewerken, verwijderen en afronden.
•	Begin- en eindtijden instellen in Nederlandse 24-uursnotatie.
•	Een afzonderlijke inleverdatum per opdracht.
•	Prioriteiten instellen met de categorieën Hoog, Gemiddeld en Laag.
•	Een voortgangsbalk per opdracht van 0% tot 100%.
•	Een ingebouwde studietimer met start- en pauzefunctie.
•	Automatisch opslaan en laden van gegevens via de browser.
•	Visuele waarschuwingen voor verstreken deadlines.
•	Een opnieuw ontworpen opdrachtkaart met overzichtelijke bediening.




App uittesten
De app is uitgetest door Jan en Pepijn. Doordat hun mij app hebben uitgetest kwam ik paar dingen achter. Jan had verteld om de datums overzichtelijker te maken en om jaartallen te switchen makkelijker maken (daarom heb ik niet pijlen bij elk nummer van en jaartal om het makkelijk te veranderen). 
Pepijn vond dat wanneer je je opdracht kunt zien dat er te veel informatie overal zat en niet overzichtelijk uitzag, dus dat heb ik veranderd met wat tekst van de datums te verkleinen en nog een functie toegevoegd. Bijvoorbeeld ik had de verwijder en bijwerk knop groot erbij gehad en dat heb ik nu veranderd naar een button. Wanneer je daarop klikt krijg je opties tussen verwijderen en bijwerken. Het ziet er nu netter uit.




Conclusie
Tijdens de ontwikkeling van StudyFlow zijn verschillende onderdelen stap voor stap opgebouwd en verbeterd. Het project begon met een eenvoudige teller om de basisprincipes van React te leren begrijpen. Vervolgens zijn steeds meer functies toegevoegd, waaronder een kalender, opdrachtenbeheer, tijdsplanning, prioriteiten en een studietimer.
Naast programmeren speelde ook het ontwerp een belangrijke rol. De applicatie is meerdere keren aangepast om de bediening eenvoudiger te maken en de beschikbare schermruimte beter te benutten.
Het resultaat is een mobiele studieplanner waarmee studenten hun schoolwerk op één plek kunnen organiseren. De belangrijkste functies zijn inmiddels gerealiseerd en vormen samen een werkende basis voor verdere ontwikkeling.

