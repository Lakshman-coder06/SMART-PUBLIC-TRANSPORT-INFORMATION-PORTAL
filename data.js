// data.js – central SAMPLE dataset. Replace with API data later.
// All values are illustrative, NOT official MTC Chennai data. Coordinates are approximate.
window.TRANSPORT_DATA = {
  city: "Chennai", mode: "bus",
  fareConfig: { currency: "₹", base: 5, perStop: 1.5, max: 25 },
  // id: [name, latitude, longitude]
  stops: {
    broadway: ["Broadway", 13.0878, 80.2847], central: ["Chennai Central", 13.0827, 80.2757],
    egmore: ["Egmore", 13.0732, 80.2609], lic: ["LIC (Anna Salai)", 13.0608, 80.2630],
    teynampet: ["Teynampet", 13.0405, 80.2503], saidapet: ["Saidapet", 13.0213, 80.2231],
    guindy: ["Guindy", 13.0067, 80.2206], meenambakkam: ["Meenambakkam", 12.9900, 80.1760],
    chromepet: ["Chromepet", 12.9516, 80.1462], tambaram: ["Tambaram", 12.9249, 80.1000],
    besant: ["Besant Nagar", 13.0003, 80.2668], adyar: ["Adyar", 13.0063, 80.2574],
    mylapore: ["Mylapore", 13.0339, 80.2619], royapettah: ["Royapettah", 13.0540, 80.2640],
    ayanavaram: ["Ayanavaram", 13.0985, 80.2330], cmbt: ["Koyambedu (CMBT)", 13.0694, 80.1948],
    vadapalani: ["Vadapalani", 13.0500, 80.2121], ashoknagar: ["Ashok Nagar", 13.0359, 80.2122],
    velachery: ["Velachery", 12.9815, 80.2180], sholinganallur: ["Sholinganallur", 12.9010, 80.2279],
    kelambakkam: ["Kelambakkam", 12.7870, 80.2200], thiruvanmiyur: ["Thiruvanmiyur", 12.9830, 80.2594],
    perambur: ["Perambur", 13.1186, 80.2337]
  },
  // duration = minutes end to end; first/last/every describe sample departures from the first stop
  routes: [
    { id: "r21g", number: "21G", name: "Broadway – Tambaram", stops: ["broadway","central","lic","teynampet","saidapet","guindy","meenambakkam","chromepet","tambaram"], duration: 85, first: "05:00", last: "22:30", every: 15, days: "Daily" },
    { id: "r23c", number: "23C", name: "Besant Nagar – Ayanavaram", stops: ["besant","adyar","mylapore","royapettah","egmore","ayanavaram"], duration: 70, first: "05:30", last: "22:00", every: 20, days: "Daily" },
    { id: "r570", number: "570", name: "Koyambedu – Kelambakkam", stops: ["cmbt","vadapalani","ashoknagar","guindy","velachery","sholinganallur","kelambakkam"], duration: 95, first: "06:00", last: "21:30", every: 25, days: "Mon–Sat" },
    { id: "r102", number: "102", name: "Broadway – Kelambakkam", stops: ["broadway","royapettah","mylapore","adyar","thiruvanmiyur","sholinganallur","kelambakkam"], duration: 100, first: "05:15", last: "21:45", every: 30, days: "Daily" },
    { id: "r29c", number: "29C", name: "Perambur – Besant Nagar", stops: ["perambur","ayanavaram","egmore","royapettah","mylapore","adyar","besant"], duration: 75, first: "05:45", last: "22:15", every: 20, days: "Daily" }
  ]
};
