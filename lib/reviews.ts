export type Review = {
  name: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Bartosz K.",
    initials: "BK",
    rating: 5,
    date: "5 måneder siden",
    text: "Det mest fantastiske og deilige bakeriet i hele Norge. Ekteparet som driver stedet er kloke, vennlige og fulle av humor. Brødet er nydelig, og bakverkene — min favoritt er sesam & tahini-rullen!",
  },
  {
    name: "Serge M.",
    initials: "SM",
    rating: 5,
    date: "4 måneder siden",
    text: "Helt magisk sted med veldig søte eiere og personal. Maten har overraskende smaker og konsistenser på søte bakevarer. Super god pizza. Surdeigsbrød er helt topp. Hellas 12 points 👍🏻",
  },
  {
    name: "Mona S.",
    initials: "MS",
    rating: 5,
    date: "2 år siden",
    text: "Lokalet var svært innbydende, det luktet himmelsk, og bak glasset i disken lå det masse godt. En liten bit av Middelhavet midt i Sarpsborg — vi kommer tilbake.",
  },
  {
    name: "Ingrid H.",
    initials: "IH",
    rating: 5,
    date: "3 måneder siden",
    text: "Beste surdeigsbrødet jeg har smakt utenfor Italia. Skorpa er sprø og krumma er åpen og saftig. Personalet er alltid blide og hjelpsomme.",
  },
  {
    name: "Lars E.",
    initials: "LE",
    rating: 5,
    date: "1 måned siden",
    text: "Vi bestilte catering til konfirmasjonen — alle gjestene snakker fortsatt om børek og baklavaen. Profesjonelle og pålitelige fra første minutt.",
  },
  {
    name: "Aisha R.",
    initials: "AR",
    rating: 5,
    date: "6 måneder siden",
    text: "En koselig oase med ekte middelhavsstemning. Kaffen er førsteklasses og baklavaen smaker akkurat som hjemme. Anbefales på det sterkeste!",
  },
];
