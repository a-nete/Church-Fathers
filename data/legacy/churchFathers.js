import { contestedTeachers } from "./contestedTeachers.js";

import { regionalCouncils } from "./regionalCouncils.js";

import { martyrs } from "./martyrs.js";

import { emperors } from "./emperors.js";

export const records = [
  {
    id: "tertullian",
    type: "father",
    name: "Tertullian",
    dates: "c. 155–c. 220",
    location: "Carthage",
    lat: 36.8529,
    lng: 10.3232,
    region: "North Africa",
    tradition: "Latin",
    imageUrl: "/images/tertullian.png",
    summary:
      "Early Latin Christian apologist and theologian, especially important for the development of Western theological vocabulary.",
    keyFacts: [
      "Associated with early Latin use of the word trinitas.",
      "Important anti-Monarchian writer, especially in Against Praxeas.",
      "A major figure in the emergence of Latin Christian theology."
    ],
    tags: ["Trinity", "Latin theology", "Apologetics", "North Africa"]
  },
  {
    id: "cyprian",
    type: "father",
    name: "Cyprian of Carthage",
    dates: "c. 200–258",
    location: "Carthage",
    lat: 36.8629,
    lng: 10.3332,
    region: "North Africa",
    tradition: "Latin",
    imageUrl: "/images/cyprian.jpg",
    summary:
      "Bishop of Carthage and martyr; central for early ecclesiology, episcopal authority, martyrdom, and church unity.",
    keyFacts: [
      "Wrote On the Unity of the Catholic Church.",
      "Important for the theology of episcopal authority.",
      "Martyred during the Valerian persecution."
    ],
    tags: ["Church unity", "Bishops", "Martyrdom", "North Africa"]
  },
  {
    id: "athanasius",
    type: "father",
    name: "Athanasius of Alexandria",
    dates: "c. 296–373",
    location: "Alexandria",
    lat: 31.2001,
    lng: 29.9187,
    region: "Egypt",
    tradition: "Greek",
    imageUrl: "/images/athanasius.jpg",
    summary:
      "Bishop of Alexandria and major defender of Nicene theology against Arian and subordinationist positions.",
    keyFacts: [
      "Central defender of the Nicene confession.",
      "Author of On the Incarnation.",
      "Important for the doctrine of Christ’s full divinity."
    ],
    tags: ["Nicaea", "Christology", "Trinity", "Alexandria"]
  },
  {
    id: "basil",
    type: "father",
    name: "Basil of Caesarea",
    dates: "c. 330–379",
    location: "Caesarea Mazaca",
    lat: 38.7205,
    lng: 35.4826,
    region: "Cappadocia",
    tradition: "Greek",
    imageUrl: "/images/basil-caesarea.jpg",
    summary:
      "One of the Cappadocian Fathers; crucial for pro-Nicene Trinitarian theology and monastic organization.",
    keyFacts: [
      "Helped clarify the distinction between ousia and hypostasis.",
      "Wrote On the Holy Spirit.",
      "Important for monastic and episcopal reform."
    ],
    tags: ["Cappadocians", "Holy Spirit", "Trinity", "Monasticism"]
  },
  {
    id: "augustine",
    type: "father",
    name: "Augustine of Hippo",
    dates: "354–430",
    location: "Hippo Regius",
    lat: 36.9000,
    lng: 7.7667,
    region: "North Africa",
    tradition: "Latin",
    imageUrl: "/images/augustine.jpg",
    summary:
      "Bishop of Hippo; one of the most influential theologians in Western Christianity.",
    keyFacts: [
      "Author of Confessions and City of God.",
      "Central for doctrines of grace, sin, memory, will, and the Church.",
      "Major opponent of Manichaeism, Donatism, and Pelagianism."
    ],
    tags: ["Grace", "Original sin", "Will", "Latin theology"]
  },
  {
    id: "ephrem",
    type: "father",
    name: "Ephrem the Syrian",
    dates: "c. 306–373",
    location: "Nisibis / Edessa",
    lat: 37.0750,
    lng: 41.2180,
    region: "Syriac East",
    tradition: "Syriac",
    imageUrl: "/images/ephrem.jpg",
    summary:
      "Syriac poet-theologian whose hymns are central to early Christian theology, biblical interpretation, and liturgical imagination.",
    keyFacts: [
      "Known as the Harp of the Holy Spirit.",
      "Used poetry and hymns as vehicles of theological argument.",
      "Important for Syriac exegesis and anti-heretical theology."
    ],
    tags: ["Syriac", "Poetry", "Hymnography", "Exegesis"]
  },
  {
    id: "nicaea",
    type: "council",
    name: "First Council of Nicaea",
    dates: "325",
    location: "Nicaea / İznik",
    lat: 40.4286,
    lng: 29.7211,
    region: "Asia Minor",
    tradition: "Ecumenical Council",
    imageUrl: "/images/nicaea-council.jpg",
    summary:
      "The first ecumenical council; addressed the Arian controversy and confessed the Son as homoousios with the Father.",
    keyFacts: [
      "Convened under Constantine.",
      "Produced the Creed of Nicaea.",
      "Central to the Church’s confession of the Son’s full divinity."
    ],
    tags: ["Council", "Arianism", "Creed", "Trinity"]
  },
  {
    id: "constantinople-381",
    type: "council",
    name: "First Council of Constantinople",
    dates: "381",
    location: "Constantinople",
    lat: 41.0082,
    lng: 28.9784,
    region: "Thrace",
    tradition: "Ecumenical Council",
    imageUrl: "/images/constantinople-council.jpg",
    summary:
      "The second ecumenical council; reaffirmed Nicene theology and addressed the divinity of the Holy Spirit.",
    keyFacts: [
      "Associated with the Niceno-Constantinopolitan Creed.",
      "Important for the doctrine of the Holy Spirit.",
      "Confirmed the pro-Nicene settlement."
    ],
    tags: ["Council", "Holy Spirit", "Creed", "Trinity"]
  },
  {
    id: "ephesus-431",
    type: "council",
    name: "Council of Ephesus",
    dates: "431",
    location: "Ephesus",
    lat: 37.9390,
    lng: 27.3410,
    region: "Asia Minor",
    tradition: "Ecumenical Council",
    imageUrl: "/images/ephesus-council.jpg",
    summary:
      "The third ecumenical council; condemned Nestorius and affirmed Mary as Theotokos in defence of Christological unity.",
    keyFacts: [
      "Associated with the title Theotokos.",
      "A central moment in the Nestorian controversy.",
      "Important for the unity of Christ’s person."
    ],
    tags: ["Council", "Theotokos", "Christology", "Nestorius"]
  },
  {
    id: "chalcedon-451",
    type: "council",
    name: "Council of Chalcedon",
    dates: "451",
    location: "Chalcedon / Kadıköy",
    lat: 40.9903,
    lng: 29.0290,
    region: "Asia Minor",
    tradition: "Ecumenical Council",
    imageUrl: "/images/chalcedon-council.jpg",
    summary:
      "The fourth ecumenical council; defined Christ as one person in two natures, without confusion, change, division, or separation.",
    keyFacts: [
      "Received Leo’s Tome.",
      "Condemned Eutyches and Dioscorus.",
      "Central for later Chalcedonian Christology."
    ],
    tags: ["Council", "Christology", "Two natures", "Chalcedon"]
  },
    {
    id: "ignatius-antioch",
    type: "father",
    isMartyr: true,
    name: "Ignatius of Antioch",
    dates: "c. 35–c. 107",
    location: "Antioch",
    lat: 36.2021,
    lng: 36.1613,
    region: "Syria",
    tradition: "Greek / Apostolic Father",
    imageUrl: "",
    summary:
      "Bishop of Antioch and martyr; one of the most important witnesses to early episcopacy, martyrdom, and Eucharistic theology.",
    keyFacts: [
      "Author of seven letters written on the way to martyrdom in Rome.",
      "Important early witness to the threefold ministry of bishop, presbyters, and deacons.",
      "Uses striking language about unity, martyrdom, and the Eucharist."
    ],
    tags: ["Apostolic Fathers", "Martyrdom", "Episcopacy", "Eucharist", "Antioch"]
  },
  {
    id: "justin-martyr",
    type: "father",
    isMartyr: true,
    name: "Justin Martyr",
    dates: "c. 100–c. 165",
    location: "Rome",
    lat: 41.9028,
    lng: 12.4964,
    region: "Italy",
    tradition: "Greek Apologist",
    imageUrl: "",
    summary:
      "Philosopher-apologist and martyr; one of the earliest major Christian writers to engage Greco-Roman philosophy directly.",
    keyFacts: [
      "Author of the First Apology and Dialogue with Trypho.",
      "Important for early Christian engagement with Platonism and Stoicism.",
      "Uses the concept of the Logos to explain Christ’s relation to divine reason and revelation."
    ],
    tags: ["Apologetics", "Logos", "Philosophy", "Martyrdom", "Rome"]
  },
  {
    id: "irenaeus-lyons",
    type: "father",
    isMartyr: true,
    martyrNote: "Traditional martyr identification; historical evidence is less secure.",
    name: "Irenaeus of Lyons",
    dates: "c. 130–c. 202",
    location: "Lyons",
    lat: 45.764,
    lng: 4.8357,
    region: "Gaul",
    tradition: "Greek / Western",
    imageUrl: "",
    summary:
      "Bishop of Lyons and major anti-Gnostic theologian; crucial for early Christian accounts of Scripture, tradition, and salvation history.",
    keyFacts: [
      "Author of Against Heresies.",
      "Important for the doctrine of recapitulation: Christ sums up and restores humanity.",
      "A major early witness to the rule of faith, apostolic succession, and the fourfold Gospel."
    ],
    tags: ["Anti-Gnostic", "Recapitulation", "Rule of faith", "Scripture", "Gaul"]
  },
  {
    id: "clement-alexandria",
    type: "father",
    name: "Clement of Alexandria",
    dates: "c. 150–c. 215",
    location: "Alexandria",
    lat: 31.19,
    lng: 29.9087,
    region: "Egypt",
    tradition: "Greek / Alexandrian",
    imageUrl: "",
    summary:
      "Christian teacher in Alexandria; important for early Christian intellectual culture, biblical interpretation, and the relation between faith and philosophy.",
    keyFacts: [
      "Author of the Protrepticus, Paedagogus, and Stromateis.",
      "Presents Greek philosophy as a kind of preparation for the Gospel.",
      "Important for Alexandrian Christian exegesis and moral formation."
    ],
    tags: ["Alexandria", "Philosophy", "Exegesis", "Moral formation", "Education"]
  },
  {
    id: "origen",
    type: "father",
    name: "Origen",
    dates: "c. 185–c. 253",
    location: "Alexandria / Caesarea",
    lat: 32.5007,
    lng: 34.892,
    region: "Palestine",
    tradition: "Greek / Alexandrian",
    imageUrl: "",
    summary:
      "Biblical scholar, theologian, and teacher; one of the most influential and controversial figures in early Christian intellectual history.",
    keyFacts: [
      "Author of On First Principles and Against Celsus.",
      "Produced the Hexapla, a monumental work of biblical scholarship.",
      "Important for allegorical exegesis, ascetic theology, and early systematic theology."
    ],
    tags: ["Exegesis", "Alexandria", "Caesarea", "Biblical scholarship", "Theology"]
  },
  {
    id: "gregory-nazianzus",
    type: "father",
    name: "Gregory of Nazianzus",
    dates: "c. 329–390",
    location: "Nazianzus / Constantinople",
    lat: 38.2779,
    lng: 34.3717,
    region: "Cappadocia",
    tradition: "Greek / Cappadocian",
    imageUrl: "/images/gregory-nazianzus.jpg",
    summary:
      "One of the Cappadocian Fathers and later known as Gregory the Theologian; central for pro-Nicene Trinitarian theology.",
    keyFacts: [
      "Author of the Five Theological Orations.",
      "Important for the doctrine of the Trinity and the full divinity of the Holy Spirit.",
      "Briefly presided over the Council of Constantinople in 381."
    ],
    tags: ["Cappadocians", "Trinity", "Holy Spirit", "Constantinople", "Theologian"]
  },
  {
    id: "gregory-nyssa",
    type: "father",
    name: "Gregory of Nyssa",
    dates: "c. 335–c. 395",
    location: "Nyssa",
    lat: 38.625,
    lng: 34.712,
    region: "Cappadocia",
    tradition: "Greek / Cappadocian",
    imageUrl: "",
    summary:
      "Cappadocian theologian and bishop; important for Trinitarian theology, theological anthropology, and mystical theology.",
    keyFacts: [
      "Brother of Basil of Caesarea and friend of Gregory of Nazianzus.",
      "Important defender of Nicene theology after 381.",
      "Known for works such as Life of Moses, On the Making of Man, and Against Eunomius."
    ],
    tags: ["Cappadocians", "Trinity", "Mystical theology", "Anthropology", "Nicene theology"]
  },
  {
    id: "john-chrysostom",
    type: "father",
    name: "John Chrysostom",
    dates: "c. 347–407",
    location: "Antioch / Constantinople",
    lat: 36.2121,
    lng: 36.1713,
    region: "Syria",
    tradition: "Greek",
    imageUrl: "/images/john-chrysostom.jpg",
    summary:
      "Preacher, biblical interpreter, and bishop of Constantinople; one of the greatest homilists of the early Church.",
    keyFacts: [
      "His name Chrysostom means golden-mouthed.",
      "Important for biblical preaching, moral exhortation, and social criticism.",
      "Served as bishop of Constantinople and died in exile."
    ],
    tags: ["Preaching", "Antioch", "Constantinople", "Exegesis", "Liturgy"]
  },
  {
    id: "ambrose",
    type: "father",
    name: "Ambrose of Milan",
    dates: "c. 339–397",
    location: "Milan",
    lat: 45.4642,
    lng: 9.19,
    region: "Italy",
    tradition: "Latin",
    imageUrl: "",
    summary:
      "Bishop of Milan; major Latin theologian, preacher, hymn-writer, and defender of Nicene orthodoxy.",
    keyFacts: [
      "Played an important role in the conversion of Augustine.",
      "Important for Latin hymnody and episcopal authority.",
      "A major defender of Nicene Christianity in the Latin West."
    ],
    tags: ["Latin theology", "Milan", "Nicene theology", "Hymnody", "Episcopacy"]
  },
  {
    id: "jerome",
    type: "father",
    name: "Jerome",
    dates: "c. 347–420",
    location: "Bethlehem",
    lat: 31.7054,
    lng: 35.2024,
    region: "Palestine",
    tradition: "Latin",
    imageUrl: "/images/jerome.jpg",
    summary:
      "Biblical scholar, translator, and ascetic writer; most famous for his Latin translation of the Bible.",
    keyFacts: [
      "Associated with the Latin Vulgate.",
      "Important for Christian biblical scholarship and Hebrew learning.",
      "Lived and worked for many years in Bethlehem."
    ],
    tags: ["Vulgate", "Biblical scholarship", "Bethlehem", "Asceticism", "Latin theology"]
  },
  {
    id: "cyril-alexandria",
    type: "father",
    name: "Cyril of Alexandria",
    dates: "c. 376–444",
    location: "Alexandria",
    lat: 31.2101,
    lng: 29.9287,
    region: "Egypt",
    tradition: "Greek / Alexandrian",
    imageUrl: "/images/cyril-alexandria.jpg",
    summary:
      "Patriarch of Alexandria and central figure in the Christological controversies leading to the Council of Ephesus.",
    keyFacts: [
      "Defended the title Theotokos for Mary.",
      "Opposed Nestorius in the controversy leading to Ephesus.",
      "Important for the doctrine of the unity of Christ’s person."
    ],
    tags: ["Christology", "Theotokos", "Ephesus", "Alexandria", "Nestorius"]
  },
  {
    id: "leo-great",
    type: "father",
    name: "Leo the Great",
    dates: "c. 400–461",
    location: "Rome",
    lat: 41.9128,
    lng: 12.5064,
    region: "Italy",
    tradition: "Latin",
    imageUrl: "",
    summary:
      "Bishop of Rome whose Tome became a central document in the Christological debates surrounding the Council of Chalcedon.",
    keyFacts: [
      "Author of the Tome of Leo.",
      "Important for the Chalcedonian definition of Christ as one person in two natures.",
      "A major figure in the development of Roman episcopal authority."
    ],
    tags: ["Rome", "Chalcedon", "Christology", "Two natures", "Papacy"]
  },

{
  id: "polycarp-smyrna",
  type: "father",
  isMartyr: true,
  name: "Polycarp of Smyrna",
  dates: "c. AD 69–155/160",
  location: "Smyrna",
  lat: 38.4237,
  lng: 27.1428,
  region: "Asia Minor",
  tradition: "Greek / Apostolic Father",
  imageUrl: "",
  summary: "Polycarp was bishop of Smyrna and one of the most important links between the apostolic generation and the later Church Fathers.",
  keyFacts: [
    "Traditionally associated with the circle of the Apostle John.",
    "His martyrdom became one of the classic early Christian accounts of witness unto death.",
    "Important for understanding episcopal authority, memory, and continuity in the second-century Church."
  ],
  tags: ["Apostolic Fathers", "Martyrdom", "Ecclesiology", "Greek"]
},
{
  id: "theophilus-antioch",
  type: "father",
  name: "Theophilus of Antioch",
  dates: "fl. c. AD 170–185",
  location: "Antioch",
  lat: 36.2021,
  lng: 36.1606,
  region: "Syria",
  tradition: "Greek",
  imageUrl: "",
  summary: "Theophilus was bishop of Antioch and an early Christian apologist who defended Christian belief against pagan criticism.",
  keyFacts: [
    "Known especially for his apologetic work addressed to Autolycus.",
    "One of the earliest Christian writers to use language associated with the Trinity.",
    "Shows how second-century Christians argued for creation, Scripture, and monotheism in a Greco-Roman setting."
  ],
  tags: ["Apologetics", "Trinity", "Scripture", "Greek"]
},
{
  id: "athenagoras-athens",
  type: "father",
  name: "Athenagoras of Athens",
  dates: "fl. c. AD 175–180",
  location: "Athens",
  lat: 37.9838,
  lng: 23.7275,
  region: "Greece",
  tradition: "Greek",
  imageUrl: "",
  summary: "Athenagoras was a Christian apologist who presented Christianity as intellectually serious and morally defensible within the world of Greek philosophy.",
  keyFacts: [
    "Argued against charges that Christians were atheists or immoral.",
    "Defended monotheism while using philosophical categories familiar to educated pagans.",
    "Important for the development of Christian apologetics before the great conciliar debates."
  ],
  tags: ["Apologetics", "Philosophy", "Greek", "Trinity"]
},
{
  id: "hippolytus-rome",
  type: "father",
  isMartyr: true,
  name: "Hippolytus of Rome",
  dates: "c. AD 170–235",
  location: "Rome",
  lat: 41.9028,
  lng: 12.4964,
  region: "Italy",
  tradition: "Greek / Latin West",
  imageUrl: "",
  summary: "Hippolytus was a Roman Christian writer associated with theology, church order, biblical interpretation, and controversy in the early third century.",
  keyFacts: [
    "Traditionally linked with early material on liturgy and church order, though attribution is debated.",
    "Wrote against heresies and participated in Roman theological controversies.",
    "Useful for showing the complexity of early Roman Christianity before the age of Constantine."
  ],
  tags: ["Ecclesiology", "Liturgy", "Heresy", "Rome"]
},
{
  id: "methodius-olympus",
  type: "father",
  isMartyr: true,
  name: "Methodius of Olympus",
  dates: "d. c. AD 311",
  location: "Olympus / Lycia",
  lat: 36.3964,
  lng: 30.4730,
  region: "Asia Minor",
  tradition: "Greek",
  imageUrl: "",
  summary: "Methodius was a Greek Christian bishop and theologian whose writings engage resurrection, asceticism, and earlier Alexandrian theology.",
  keyFacts: [
    "Known for defending bodily resurrection and Christian ascetic ideals.",
    "Often remembered for his criticism or correction of aspects of Origen’s legacy.",
    "Represents theological development in the period just before Nicaea."
  ],
  tags: ["Resurrection", "Asceticism", "Origen", "Greek"]
},
{
  id: "eusebius-caesarea",
  type: "father",
  name: "Eusebius of Caesarea",
  dates: "c. AD 260–339",
  location: "Caesarea Maritima",
  lat: 32.5000,
  lng: 34.9000,
  region: "Palestine",
  tradition: "Greek",
  imageUrl: "",
  summary: "Eusebius was bishop of Caesarea and the first major historian of the Christian Church, though his theology and imperial politics remain debated.",
  keyFacts: [
    "Author of the Ecclesiastical History, a foundational source for early Christian history.",
    "Preserved valuable information about earlier Christian writers, martyrs, bishops, and controversies.",
    "Important but complex witness to Constantine, Nicaea, and the transformation of Christianity after imperial favour."
  ],
  tags: ["Church History", "Constantine", "Nicaea", "Greek"]
},
{
  id: "antony-great",
  type: "father",
  name: "Antony the Great",
  dates: "c. AD 251–356",
  location: "Egyptian Desert",
  lat: 28.9269,
  lng: 32.3496,
  region: "Egypt",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Antony was the most famous early desert monk and became a model of ascetic struggle, spiritual discipline, and withdrawal from worldly ambition.",
  keyFacts: [
    "His Life, written by Athanasius, helped popularise monastic ideals across the Christian world.",
    "Represents the rise of desert asceticism in Egypt.",
    "Important for teaching how holiness, discipline, and spiritual warfare became central themes in late ancient Christianity."
  ],
  tags: ["Monasticism", "Asceticism", "Egypt", "Spirituality"]
},
{
  id: "pachomius",
  type: "father",
  name: "Pachomius",
  dates: "c. AD 292–348",
  location: "Tabennisi",
  lat: 26.0500,
  lng: 32.2500,
  region: "Egypt",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Pachomius was a founder of organised communal monasticism and helped shape the institutional life of Christian ascetic communities.",
  keyFacts: [
    "Associated with the development of cenobitic, or communal, monastic life.",
    "His monastic rule influenced later forms of organised religious life.",
    "Complements Antony by showing the move from solitary asceticism to structured communities."
  ],
  tags: ["Monasticism", "Asceticism", "Egypt", "Community"]
},
{
  id: "hilary-poitiers",
  type: "father",
  name: "Hilary of Poitiers",
  dates: "c. AD 310–367",
  location: "Poitiers",
  lat: 46.5802,
  lng: 0.3404,
  region: "Gaul",
  tradition: "Latin",
  imageUrl: "",
  summary: "Hilary was a major Latin defender of Nicene theology during the fourth-century Trinitarian controversies.",
  keyFacts: [
    "Sometimes called the ‘Athanasius of the West’ because of his opposition to anti-Nicene theology.",
    "Helped translate Greek Trinitarian debates into Latin theological vocabulary.",
    "Important for showing that Nicaea was received, defended, and clarified across both East and West."
  ],
  tags: ["Trinity", "Nicaea", "Latin", "Gaul"]
},
{
  id: "epiphanius-salamis",
  type: "father",
  name: "Epiphanius of Salamis",
  dates: "c. AD 315–403",
  location: "Salamis / Constantia",
  lat: 35.1844,
  lng: 33.9014,
  region: "Cyprus",
  tradition: "Greek",
  imageUrl: "",
  summary: "Epiphanius was bishop of Salamis and a prolific heresiologist whose writings preserve valuable, if often polemical, information about early Christian groups.",
  keyFacts: [
    "Best known for the Panarion, a large catalogue of heresies.",
    "Important for studying orthodoxy, heresy, and boundary-making in the fourth-century Church.",
    "His work is historically useful but should be read with awareness of its polemical aims."
  ],
  tags: ["Heresy", "Ecclesiology", "Greek", "Cyprus"]
},
{
  id: "papias-hierapolis",
  type: "father",
  name: "Papias of Hierapolis",
  dates: "c. AD 60–130",
  location: "Hierapolis",
  lat: 37.9244,
  lng: 29.1233,
  region: "Asia Minor",
  tradition: "Greek / Apostolic Father",
  imageUrl: "",
  summary: "Papias was an early bishop of Hierapolis whose lost writings preserved traditions about the origins of the Gospels and the apostolic generation.",
  keyFacts: [
    "Known mainly through fragments quoted by later authors such as Eusebius.",
    "Important for early traditions about Matthew, Mark, and apostolic memory.",
    "Shows how second-century Christians valued oral testimony and continuity with the apostles."
  ],
  tags: ["Apostolic Fathers", "Scripture", "Tradition", "Greek"]
},
{
  id: "aristides-athens",
  type: "father",
  name: "Aristides of Athens",
  dates: "fl. c. AD 125–140",
  location: "Athens",
  lat: 37.9838,
  lng: 23.7275,
  region: "Greece",
  tradition: "Greek",
  imageUrl: "",
  summary: "Aristides was one of the earliest Christian apologists, presenting Christianity as morally serious and intellectually defensible before the Roman world.",
  keyFacts: [
    "Associated with an apology addressed to the emperor.",
    "Contrasts Christian worship and ethics with pagan, Jewish, and other religious practices.",
    "Useful for teaching how early Christians explained themselves to imperial and philosophical audiences."
  ],
  tags: ["Apologetics", "Ethics", "Greek", "Empire"]
},
{
  id: "melito-sardis",
  type: "father",
  name: "Melito of Sardis",
  dates: "d. c. AD 180",
  location: "Sardis",
  lat: 38.4883,
  lng: 28.0403,
  region: "Asia Minor",
  tradition: "Greek",
  imageUrl: "",
  summary: "Melito was bishop of Sardis and an important second-century writer, especially known for his powerful Paschal theology.",
  keyFacts: [
    "His work On Pascha interprets Christ’s Passion through the language of Passover.",
    "Important for early Christian preaching, typology, and biblical interpretation.",
    "Shows how Christians read Israel’s Scriptures as fulfilled in Christ."
  ],
  tags: ["Pascha", "Christology", "Typology", "Scripture"]
},
{
  id: "minucius-felix",
  type: "father",
  name: "Minucius Felix",
  dates: "fl. c. AD 200–240",
  location: "Rome",
  lat: 41.9028,
  lng: 12.4964,
  region: "Italy",
  tradition: "Latin",
  imageUrl: "",
  summary: "Minucius Felix was a Latin Christian apologist whose dialogue Octavius presents Christianity as rational, moral, and compatible with philosophical seriousness.",
  keyFacts: [
    "His Octavius is one of the earliest surviving works of Latin Christian apologetics.",
    "Defends Christians against accusations of atheism, secrecy, and immorality.",
    "Useful for showing how Christianity entered Latin literary and philosophical culture."
  ],
  tags: ["Apologetics", "Latin", "Philosophy", "Rome"]
},
{
  id: "novatian",
  type: "father",
  name: "Novatian",
  dates: "c. AD 200–258",
  location: "Rome",
  lat: 41.9028,
  lng: 12.4964,
  region: "Italy",
  tradition: "Latin",
  imageUrl: "",
  summary: "Novatian was a Roman presbyter and theologian whose Trinitarian writing is important, though his role in a rigorist schism made him a contested figure.",
  keyFacts: [
    "His treatise On the Trinity is a major early Latin theological text.",
    "Associated with controversy over whether Christians who lapsed under persecution could be restored.",
    "Important for teaching both doctrinal development and disputes over penance, purity, and church unity."
  ],
  tags: ["Trinity", "Schism", "Ecclesiology", "Latin"]
},
{
  id: "lactantius",
  type: "father",
  name: "Lactantius",
  dates: "c. AD 250–325",
  location: "Nicomedia",
  lat: 40.7654,
  lng: 29.9408,
  region: "Asia Minor",
  tradition: "Latin",
  imageUrl: "",
  summary: "Lactantius was a Latin Christian apologist and teacher whose elegant style earned him later fame as a Christian Cicero.",
  keyFacts: [
    "Served in the world of imperial education before and during the Constantinian period.",
    "His Divine Institutes offered a broad defence of Christian truth against pagan religion and philosophy.",
    "Important for understanding Christianity’s intellectual transition from persecuted movement to imperial religion."
  ],
  tags: ["Apologetics", "Latin", "Constantine", "Empire"]
},
{
  id: "alexander-alexandria",
  type: "father",
  name: "Alexander of Alexandria",
  dates: "d. AD 328",
  location: "Alexandria",
  lat: 31.2001,
  lng: 29.9187,
  region: "Egypt",
  tradition: "Greek",
  imageUrl: "",
  summary: "Alexander was bishop of Alexandria during the outbreak of the Arian controversy and helped set the stage for the Council of Nicaea.",
  keyFacts: [
    "Opposed Arius before the controversy became empire-wide.",
    "Important for the theological background to the Nicene debates.",
    "His episcopate connects Alexandrian theology, ecclesiastical authority, and the first ecumenical council."
  ],
  tags: ["Nicaea", "Trinity", "Alexandria", "Arian Controversy"]
},
{
  id: "cyril-jerusalem",
  type: "father",
  name: "Cyril of Jerusalem",
  dates: "c. AD 313–386",
  location: "Jerusalem",
  lat: 31.7683,
  lng: 35.2137,
  region: "Palestine",
  tradition: "Greek",
  imageUrl: "",
  summary: "Cyril was bishop of Jerusalem and is especially important for his catechetical lectures on creed, baptism, Eucharist, and Christian formation.",
  keyFacts: [
    "His Catechetical Lectures are a major source for fourth-century instruction of converts.",
    "Important for understanding creed, liturgy, sacraments, and formation in Jerusalem.",
    "Shows how doctrine was taught pastorally, not only debated in councils."
  ],
  tags: ["Catechesis", "Liturgy", "Sacraments", "Jerusalem"]
},
{
  id: "macrina-younger",
  type: "father",
  name: "Macrina the Younger",
  dates: "c. AD 327–379",
  location: "Annisa / Pontus",
  lat: 40.6500,
  lng: 36.0000,
  region: "Asia Minor",
  tradition: "Greek / Cappadocian",
  imageUrl: "",
  summary: "Macrina was a Cappadocian ascetic and theologian whose life deeply shaped Basil of Caesarea and Gregory of Nyssa.",
  keyFacts: [
    "Remembered through Gregory of Nyssa’s Life of Macrina and dialogue On the Soul and Resurrection.",
    "Important for Cappadocian asceticism, family networks, and theological formation.",
    "Shows that women were central to the intellectual and spiritual life of the early Church."
  ],
  tags: ["Asceticism", "Cappadocian", "Monasticism", "Women"]
},
{
  id: "vincent-lerins",
  type: "father",
  name: "Vincent of Lérins",
  dates: "d. c. AD 445",
  location: "Lérins",
  lat: 43.5086,
  lng: 7.0469,
  region: "Gaul",
  tradition: "Latin / Monastic",
  imageUrl: "",
  summary: "Vincent was a monk of Lérins best known for his reflections on catholic doctrine, tradition, and legitimate theological development.",
  keyFacts: [
    "Known for the Commonitorium, a work on discerning true doctrine from novelty.",
    "Associated with the principle of what has been believed everywhere, always, and by all.",
    "Useful for teaching tradition, doctrinal development, and the Church’s memory just before Chalcedon."
  ],
  tags: ["Tradition", "Doctrine", "Latin", "Monasticism"]
},
{
  id: "clement-rome",
  type: "father",
  isMartyr: true,
  martyrNote: "Traditional martyr identification; historical evidence is less secure.",
  name: "Clement of Rome",
  dates: "fl. c. AD 90–100",
  location: "Rome",
  lat: 41.9028,
  lng: 12.4964,
  region: "Italy",
  tradition: "Latin West / Apostolic Father",
  imageUrl: "",
  summary: "Clement of Rome is traditionally associated with early Roman Christianity and with one of the earliest surviving Christian letters outside the New Testament.",
  keyFacts: [
    "The letter known as 1 Clement addresses order, humility, and reconciliation in the Corinthian church.",
    "Important for early ideas of ecclesial authority, apostolic succession, and church unity.",
    "Shows Roman Christianity before the later papal and conciliar structures had fully developed."
  ],
  tags: ["Apostolic Fathers", "Ecclesiology", "Rome", "Church Order"]
},
{
  id: "hermas-rome",
  type: "father",
  name: "Hermas",
  dates: "fl. c. AD 100–150",
  location: "Rome",
  lat: 41.9028,
  lng: 12.4964,
  region: "Italy",
  tradition: "Latin West / Early Christian Writer",
  imageUrl: "",
  summary: "Hermas was associated with the Shepherd of Hermas, a widely read early Christian text concerned with repentance, visions, moral reform, and church discipline.",
  keyFacts: [
    "The Shepherd of Hermas was highly valued by some early Christian communities.",
    "Important for early Christian teaching on post-baptismal repentance.",
    "Useful for showing the pastoral and moral concerns of second-century Roman Christianity."
  ],
  tags: ["Repentance", "Visions", "Ecclesiology", "Rome"]
},
{
  id: "tatian",
  type: "father",
  name: "Tatian",
  dates: "c. AD 120–180",
  location: "Rome / Syria",
  lat: 41.9028,
  lng: 12.4964,
  region: "Rome and Syria",
  tradition: "Greek / Syriac-leaning",
  imageUrl: "",
  summary: "Tatian was a student of Justin Martyr and an important second-century Christian apologist, though later tradition remembered him as a controversial figure.",
  keyFacts: [
    "Known for his Address to the Greeks, a sharp critique of pagan culture.",
    "Associated with the Diatessaron, a harmony of the four Gospels influential in Syriac Christianity.",
    "Useful for teaching apologetics, Gospel reception, and the contested boundaries of orthodoxy."
  ],
  tags: ["Apologetics", "Gospels", "Syriac", "Controversy"]
},
{
  id: "hegesippus",
  type: "father",
  name: "Hegesippus",
  dates: "fl. c. AD 150–180",
  location: "Jerusalem / Rome",
  lat: 31.7683,
  lng: 35.2137,
  region: "Palestine and Rome",
  tradition: "Greek / Jewish-Christian",
  imageUrl: "",
  summary: "Hegesippus was an early Christian writer whose lost works preserved traditions about apostolic succession, heresy, and the churches of the second century.",
  keyFacts: [
    "Known mostly through fragments preserved by Eusebius.",
    "Important for early Christian memory of Jerusalem, Rome, and episcopal succession.",
    "Useful for showing how Christians used historical continuity as an argument against heresy."
  ],
  tags: ["Tradition", "Ecclesiology", "Heresy", "Church History"]
},
{
  id: "gregory-thaumaturgus",
  type: "father",
  name: "Gregory Thaumaturgus",
  dates: "c. AD 213–270",
  location: "Neocaesarea",
  lat: 40.3167,
  lng: 36.5500,
  region: "Pontus",
  tradition: "Greek",
  imageUrl: "",
  summary: "Gregory Thaumaturgus was a bishop of Neocaesarea and a major figure in the reception of Origen’s teaching in Asia Minor.",
  keyFacts: [
    "Studied with Origen and later praised him in an important panegyric.",
    "Remembered as a missionary bishop and wonderworker.",
    "Useful for teaching Origen’s influence beyond Alexandria and Caesarea."
  ],
  tags: ["Origen", "Mission", "Asia Minor", "Greek"]
},
{
  id: "dionysius-alexandria",
  type: "father",
  name: "Dionysius of Alexandria",
  dates: "c. AD 190–264",
  location: "Alexandria",
  lat: 31.2001,
  lng: 29.9187,
  region: "Egypt",
  tradition: "Greek",
  imageUrl: "",
  summary: "Dionysius was bishop of Alexandria during persecution, plague, and theological controversy in the third century.",
  keyFacts: [
    "Important for debates over repentance, rebaptism, and church discipline.",
    "Engaged theological questions that anticipated later Trinitarian controversy.",
    "Shows the importance of Alexandria before Athanasius and the Council of Nicaea."
  ],
  tags: ["Alexandria", "Trinity", "Ecclesiology", "Persecution"]
},
{
  id: "peter-alexandria",
  type: "father",
  isMartyr: true,
  name: "Peter of Alexandria",
  dates: "d. AD 311",
  location: "Alexandria",
  lat: 31.2001,
  lng: 29.9187,
  region: "Egypt",
  tradition: "Greek",
  imageUrl: "",
  summary: "Peter of Alexandria was bishop of Alexandria and a martyr during the Great Persecution, just before the Constantinian transformation of the Church.",
  keyFacts: [
    "Remembered as the last major Alexandrian bishop before the rise of the Arian controversy.",
    "His career belongs to the transition from persecution to imperial Christianity.",
    "Useful for teaching martyrdom, episcopal authority, and the pre-Nicene Alexandrian tradition."
  ],
  tags: ["Martyrdom", "Alexandria", "Persecution", "Pre-Nicene"]
},
{
  id: "aphrahat",
  type: "father",
  name: "Aphrahat",
  dates: "fl. c. AD 337–345",
  location: "Persian Empire / Nisibis region",
  lat: 37.0750,
  lng: 41.2144,
  region: "Syriac East",
  tradition: "Syriac",
  imageUrl: "",
  summary: "Aphrahat, known as the Persian Sage, was one of the earliest major Syriac Christian writers.",
  keyFacts: [
    "His Demonstrations are central witnesses to early Syriac theology and exegesis.",
    "Important for understanding Christianity outside the Roman Empire.",
    "Shows a Semitic Christian tradition developing alongside Greek and Latin theology."
  ],
  tags: ["Syriac", "Exegesis", "Persian Church", "Asceticism"]
},
{
  id: "didymus-blind",
  type: "father",
  name: "Didymus the Blind",
  dates: "c. AD 313–398",
  location: "Alexandria",
  lat: 31.2001,
  lng: 29.9187,
  region: "Egypt",
  tradition: "Greek / Alexandrian",
  imageUrl: "",
  summary: "Didymus the Blind was an Alexandrian teacher and exegete associated with the catechetical tradition and the legacy of Origen.",
  keyFacts: [
    "Known for biblical commentaries and theological works.",
    "Important for Alexandrian exegesis and Trinitarian theology.",
    "Later controversy over Origenism affected the reception of his work."
  ],
  tags: ["Alexandria", "Exegesis", "Origen", "Trinity"]
},
{
  id: "john-cassian",
  type: "father",
  name: "John Cassian",
  dates: "c. AD 360–435",
  location: "Marseille",
  lat: 43.2965,
  lng: 5.3698,
  region: "Gaul",
  tradition: "Latin / Monastic",
  imageUrl: "",
  summary: "John Cassian transmitted eastern monastic wisdom to the Latin West and became a major figure in the development of western monastic spirituality.",
  keyFacts: [
    "His Institutes and Conferences shaped later western monasticism.",
    "Important for teaching prayer, ascetic discipline, and the passions.",
    "His views on grace and human cooperation later became controversial in Latin theology."
  ],
  tags: ["Monasticism", "Asceticism", "Latin", "Gaul"]
},
{
  id: "serapion-antioch",
  type: "father",
  name: "Serapion of Antioch",
  dates: "d. c. AD 211",
  location: "Antioch",
  lat: 36.2021,
  lng: 36.1606,
  region: "Syria",
  tradition: "Greek",
  imageUrl: "",
  summary: "Serapion was bishop of Antioch and an important witness to early debates about Scripture, orthodoxy, and disputed Christian writings.",
  keyFacts: [
    "Known especially for his response to the Gospel of Peter.",
    "Important for early questions about canon, authority, and doctrinal testing.",
    "Shows Antioch’s importance as a centre of episcopal and theological judgment."
  ],
  tags: ["Scripture", "Canon", "Heresy", "Antioch"]
},
{
  id: "julius-africanus",
  type: "father",
  name: "Julius Africanus",
  dates: "c. AD 160–240",
  location: "Emmaus Nicopolis",
  lat: 31.8393,
  lng: 34.9890,
  region: "Palestine",
  tradition: "Greek",
  imageUrl: "",
  summary: "Julius Africanus was an early Christian scholar and chronographer who helped place biblical history within a wider universal chronology.",
  keyFacts: [
    "Known for his Chronographiai, an important early Christian work of chronology.",
    "Corresponded with Origen on textual and interpretive questions.",
    "Useful for teaching how Christians related Scripture to world history."
  ],
  tags: ["Chronology", "Scripture", "Origen", "History"]
},
{
  id: "firmilian-caesarea",
  type: "father",
  name: "Firmilian of Caesarea",
  dates: "c. AD 200–268",
  location: "Caesarea in Cappadocia",
  lat: 38.7205,
  lng: 35.4826,
  region: "Cappadocia",
  tradition: "Greek",
  imageUrl: "",
  summary: "Firmilian was bishop of Caesarea in Cappadocia and a major third-century figure in debates over baptism, episcopal authority, and church unity.",
  keyFacts: [
    "Associated with Origen and the theological networks of Asia Minor.",
    "Supported Cyprian of Carthage in the controversy over rebaptism.",
    "Helps connect North African, Roman, and Cappadocian ecclesial debates before Nicaea."
  ],
  tags: ["Ecclesiology", "Baptism", "Cappadocia", "Origen"]
},
{
  id: "arnobius-sicca",
  type: "father",
  name: "Arnobius of Sicca",
  dates: "fl. c. AD 300–310",
  location: "Sicca Veneria",
  lat: 36.1827,
  lng: 8.7147,
  region: "North Africa",
  tradition: "Latin",
  imageUrl: "",
  summary: "Arnobius was a North African rhetorician and Christian apologist whose work attacks pagan religion and defends Christianity during the age of persecution.",
  keyFacts: [
    "Known for Against the Pagans, a vigorous Latin apologetic work.",
    "Represents North African Christianity just before Constantine.",
    "His theology is sometimes rough-edged, making him useful for showing apologetics in formation rather than in polished dogmatic form."
  ],
  tags: ["Apologetics", "Latin", "North Africa", "Paganism"]
},
{
  id: "marius-victorinus",
  type: "father",
  name: "Marius Victorinus",
  dates: "c. AD 280–365",
  location: "Rome",
  lat: 41.9028,
  lng: 12.4964,
  region: "Italy",
  tradition: "Latin",
  imageUrl: "",
  summary: "Marius Victorinus was a Roman rhetorician and convert whose Latin Trinitarian writings helped bring philosophical vocabulary into Nicene theology.",
  keyFacts: [
    "His conversion made a strong impression on Augustine.",
    "Wrote in defence of Nicene Trinitarian doctrine.",
    "Important for the meeting of Latin rhetoric, philosophy, and Christian theology."
  ],
  tags: ["Trinity", "Nicaea", "Latin", "Philosophy"]
},
{
  id: "eustathius-antioch",
  type: "father",
  name: "Eustathius of Antioch",
  dates: "d. c. AD 337",
  location: "Antioch",
  lat: 36.2021,
  lng: 36.1606,
  region: "Syria",
  tradition: "Greek",
  imageUrl: "",
  summary: "Eustathius was bishop of Antioch and an important early opponent of Arian theology after the Council of Nicaea.",
  keyFacts: [
    "Participated in the early pro-Nicene struggle after 325.",
    "His conflict and deposition show how theological disputes were entangled with episcopal politics.",
    "Useful for teaching the unstable reception of Nicaea in the decades after the council."
  ],
  tags: ["Nicaea", "Trinity", "Antioch", "Arian Controversy"]
},
{
  id: "optatus-milevis",
  type: "father",
  name: "Optatus of Milevis",
  dates: "fl. c. AD 360–385",
  location: "Milevis",
  lat: 36.4500,
  lng: 6.2667,
  region: "North Africa",
  tradition: "Latin",
  imageUrl: "",
  summary: "Optatus was a North African bishop who wrote against the Donatists and helped shape Latin arguments about the unity and catholicity of the Church.",
  keyFacts: [
    "His anti-Donatist writings are important background to Augustine’s later ecclesiology.",
    "Argued that the holiness of the Church does not depend simply on the purity of individual ministers.",
    "Useful for teaching schism, sacraments, persecution, and catholic unity in North Africa."
  ],
  tags: ["Donatism", "Ecclesiology", "Sacraments", "North Africa"]
},
{
  id: "diodore-tarsus",
  type: "father",
  name: "Diodore of Tarsus",
  dates: "d. c. AD 394",
  location: "Tarsus",
  lat: 36.9167,
  lng: 34.8951,
  region: "Cilicia",
  tradition: "Greek / Antiochene",
  imageUrl: "",
  summary: "Diodore was bishop of Tarsus and an important representative of Antiochene biblical interpretation, though his later reception became controversial.",
  keyFacts: [
    "Associated with literal and historical approaches to biblical exegesis.",
    "Influenced later Antiochene theologians, including Theodore of Mopsuestia.",
    "Important for understanding the background to later Christological debates."
  ],
  tags: ["Exegesis", "Antiochene", "Christology", "Controversy"]
},
{
  id: "evagrius-ponticus",
  type: "father",
  name: "Evagrius Ponticus",
  dates: "AD 345–399",
  location: "Kellia, Egyptian Desert",
  lat: 30.7833,
  lng: 30.5833,
  region: "Egypt",
  tradition: "Greek / Monastic",
  imageUrl: "",
  summary: "Evagrius was a brilliant monastic theologian whose writings on prayer, asceticism, and the passions deeply shaped eastern Christian spirituality, despite later controversy over Origenism.",
  keyFacts: [
    "Developed influential teaching on thoughts, passions, prayer, and ascetic discernment.",
    "Associated with the Egyptian desert and the intellectual monastic tradition.",
    "Important but contested because of later Origenist controversies."
  ],
  tags: ["Monasticism", "Asceticism", "Prayer", "Origen"]
},
{
  id: "paulinus-nola",
  type: "father",
  name: "Paulinus of Nola",
  dates: "AD 354–431",
  location: "Nola",
  lat: 40.9260,
  lng: 14.5282,
  region: "Italy",
  tradition: "Latin",
  imageUrl: "",
  summary: "Paulinus was a Latin Christian poet, bishop, and aristocratic convert whose life shows the union of ascetic renunciation, literary culture, and episcopal service.",
  keyFacts: [
    "Renounced aristocratic wealth and became associated with ascetic Christian devotion.",
    "Known for poetry, letters, and devotion to St Felix of Nola.",
    "Useful for teaching late antique conversion, patronage, pilgrimage, poetry, and the cult of saints."
  ],
  tags: ["Latin", "Asceticism", "Poetry", "Saints"]
},
{
  id: "amoun-nitria",
  type: "father",
  name: "Amoun of Nitria",
  dates: "c. AD 290–347",
  location: "Nitria",
  lat: 30.3333,
  lng: 30.3333,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Amoun was an early Egyptian monk associated with the foundation of monastic life in Nitria, one of the great centres of desert asceticism.",
  keyFacts: [
    "Traditionally remembered as a founder of the monastic settlement at Nitria.",
    "Represents the movement from solitary asceticism toward loose monastic communities.",
    "Important for showing how the Egyptian desert became a major centre of Christian spiritual formation."
  ],
  tags: ["Desert Fathers", "Monasticism", "Asceticism", "Egypt"]
},
{
  id: "macarius-egyptian",
  type: "father",
  name: "Macarius the Egyptian",
  dates: "c. AD 300–391",
  location: "Scetis",
  lat: 30.3500,
  lng: 30.5000,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Macarius the Egyptian was one of the most famous monks of Scetis and a central figure in the spirituality of the Desert Fathers.",
  keyFacts: [
    "Associated with the desert of Scetis, one of the great centres of Egyptian monasticism.",
    "Remembered for sayings on humility, prayer, watchfulness, and spiritual struggle.",
    "Important for teaching the practical and experiential character of desert theology."
  ],
  tags: ["Desert Fathers", "Monasticism", "Prayer", "Egypt"]
},
{
  id: "macarius-alexandria",
  type: "father",
  name: "Macarius of Alexandria",
  dates: "d. c. AD 395",
  location: "Kellia",
  lat: 30.7833,
  lng: 30.5833,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Macarius of Alexandria was a priest and desert ascetic associated with rigorous discipline and the monastic settlements of Lower Egypt.",
  keyFacts: [
    "Often distinguished from Macarius the Egyptian.",
    "Associated with the monastic world of Nitria, Kellia, and Scetis.",
    "Useful for showing the variety of ascetic practice within Egyptian monasticism."
  ],
  tags: ["Desert Fathers", "Monasticism", "Asceticism", "Egypt"]
},
{
  id: "pambo",
  type: "father",
  name: "Pambo",
  dates: "d. c. AD 375",
  location: "Nitria",
  lat: 30.3333,
  lng: 30.3333,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Pambo was an early desert monk remembered for silence, simplicity, and the slow acquisition of wisdom through disciplined practice.",
  keyFacts: [
    "Associated with Nitria and the early Egyptian monastic movement.",
    "Remembered in desert tradition for silence and restraint of speech.",
    "Important for teaching ascetic wisdom as a way of life rather than abstract theory."
  ],
  tags: ["Desert Fathers", "Wisdom", "Asceticism", "Egypt"]
},
{
  id: "john-dwarf",
  type: "father",
  name: "John the Dwarf",
  dates: "c. AD 339–405",
  location: "Scetis",
  lat: 30.3500,
  lng: 30.5000,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "John the Dwarf was a monk of Scetis and one of the best-known figures in the sayings tradition of the Desert Fathers.",
  keyFacts: [
    "Remembered for obedience, humility, and spiritual patience.",
    "Associated with some of the most memorable stories in the Apophthegmata Patrum.",
    "Useful for teaching desert spirituality through concrete anecdotes and moral formation."
  ],
  tags: ["Desert Fathers", "Humility", "Obedience", "Egypt"]
},
{
  id: "moses-black",
  type: "father",
  name: "Moses the Black",
  dates: "c. AD 330–405",
  location: "Scetis",
  lat: 30.3500,
  lng: 30.5000,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Moses the Black was a desert monk remembered for repentance, humility, and transformation from a violent past into sanctity.",
  keyFacts: [
    "One of the most vivid conversion stories in the desert tradition.",
    "Frequently associated with teaching on non-judgment and repentance.",
    "Important for showing desert monasticism as a school of mercy, transformation, and spiritual struggle."
  ],
  tags: ["Desert Fathers", "Repentance", "Humility", "Egypt"]
},
{
  id: "arsenius-great",
  type: "father",
  name: "Arsenius the Great",
  dates: "c. AD 354–445",
  location: "Scetis",
  lat: 30.3500,
  lng: 30.5000,
  region: "Egyptian Desert",
  tradition: "Roman / Egyptian Monastic",
  imageUrl: "",
  summary: "Arsenius was a highly educated Roman who withdrew into the Egyptian desert and became a model of silence, detachment, and contemplative discipline.",
  keyFacts: [
    "Traditionally remembered as a former tutor in the imperial court.",
    "His sayings emphasise silence, solitude, and withdrawal from worldly honour.",
    "Useful for teaching the contrast between classical education, imperial culture, and desert renunciation."
  ],
  tags: ["Desert Fathers", "Silence", "Asceticism", "Egypt"]
},
{
  id: "poemen-great",
  type: "father",
  name: "Poemen the Great",
  dates: "c. AD 340–450",
  location: "Scetis",
  lat: 30.3500,
  lng: 30.5000,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Poemen was one of the most frequently cited elders in the sayings of the Desert Fathers and became a major voice of practical monastic wisdom.",
  keyFacts: [
    "Many sayings in the Apophthegmata Patrum are attributed to him.",
    "His teaching often stresses humility, discernment, patience, and mercy.",
    "Important for showing how desert wisdom was preserved as short, memorable spiritual instruction."
  ],
  tags: ["Desert Fathers", "Wisdom", "Discernment", "Egypt"]
},
{
  id: "syncletica-alexandria",
  type: "father",
  name: "Syncletica of Alexandria",
  dates: "c. AD 270–350",
  location: "Alexandria / Egyptian Desert",
  lat: 31.2001,
  lng: 29.9187,
  region: "Egypt",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Syncletica was one of the most important Desert Mothers, remembered for ascetic teaching, spiritual counsel, and renunciation.",
  keyFacts: [
    "Often presented as a female counterpart to the great Egyptian desert elders.",
    "Her sayings teach discernment, humility, endurance, and spiritual warfare.",
    "Important for showing that women were part of the ascetic and theological wisdom tradition of early monasticism."
  ],
  tags: ["Desert Mothers", "Monasticism", "Asceticism", "Women"]
},
{
  id: "sarah-desert",
  type: "father",
  name: "Sarah of the Desert",
  dates: "fl. c. AD 380–430",
  location: "Lower Egypt",
  lat: 30.8000,
  lng: 31.0000,
  region: "Egyptian Desert",
  tradition: "Egyptian / Monastic",
  imageUrl: "",
  summary: "Sarah was a Desert Mother remembered in the sayings tradition for courage, perseverance, and spiritual authority.",
  keyFacts: [
    "Her sayings are preserved among the traditions of the desert elders.",
    "Known for sharp teaching on courage, temptation, and spiritual endurance.",
    "Useful for broadening the map beyond male monastic figures while staying within the desert tradition."
  ],
  tags: ["Desert Mothers", "Asceticism", "Wisdom", "Women"]
},
  ...regionalCouncils,
  ...contestedTeachers,
  ...martyrs,
  ...emperors,
];