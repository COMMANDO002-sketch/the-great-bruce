export const birthday = {
  name: "Kazeem Oluwadamilare",
  greatBruce: "The Great Bruce",
  malay: "Malay",
  date: "December 2",
  dateShort: "DEC 02",
};

export const storyPhoto = {
  src: "/assets/gallery-18.jpeg",
  alt: "Kazeem seated in a red-and-black jacket, looking down at a printed page.",
};

const originalPhotos = [
  ["Memories", "Purple moments together", "A photo collage featuring Kazeem in purple outfits alongside other people.", false],
  ["Memories", "A portrait with friends", "Kazeem in a purple outfit in a collage of group portraits.", false],
  ["Portraits", "A formal portrait", "Kazeem standing in a dark formal uniform with a red sash and peaked cap, beside potted plants.", true],
  ["Portraits", "A confident pose", "Kazeem standing outdoors in a dark formal uniform and beret.", true],
  ["Portraits", "A classic look", "Kazeem standing outdoors in a dark formal outfit and broad-brimmed hat.", false],
  ["Portraits", "A formal portrait", "Kazeem standing outdoors in a dark formal outfit and broad-brimmed hat.", false],
  ["Portraits", "A quiet moment", "Kazeem in a dark formal outfit with a light shoulder sash, looking down.", true],
  ["Portraits", "A bright smile", "Kazeem smiling in a dark formal outfit and cap.", false],
].map(([category, caption, alt, featured], index) => ({
  id: `original-${index + 1}`,
  src: `/assets/photo-${index + 1}.jpeg`,
  category,
  caption,
  alt,
  kicker: category === "Memories" ? "Together" : "Portrait",
  featured,
}));

const uploadedPhotos = [
  ["09", "Style", "A red graphic look", "Kazeem posing in a red, black, and white graphic T-shirt with dark trousers.", false],
  ["10", "Style", "A sharp orange suit", "Kazeem in a bright orange suit, standing with his arms crossed.", true],
  ["11", "Style", "Orange, in motion", "Kazeem walking outdoors in a bright orange outfit.", false],
  ["12", "Style", "A relaxed pose", "Kazeem seated in a yellow-and-black outfit.", false],
  ["13", "Portraits", "A monochrome frame", "A black-and-white portrait of Kazeem seated in a graphic top.", false],
  ["14", "Style", "Red and black", "Kazeem seated in a red-and-black jacket with dark trousers.", false],
  ["15", "Style", "Mirror-side details", "Kazeem taking a mirror selfie in a red, black, and white jacket, jeans, and a cap.", false],
  ["16", "Style", "Yellow and black", "Kazeem taking a mirror selfie in a yellow-and-black top and dark trousers.", false],
  ["17", "Portraits", "A seated portrait", "Kazeem seated in a red-and-black outfit against a yellow background.", false],
  ["19", "Style", "Graphic tee", "Kazeem posing in a red graphic T-shirt and dark trousers.", false],
  ["20", "Style", "A mirror look", "Kazeem taking a mirror selfie in a yellow-and-black jersey, dark trousers, and cap.", false],
  ["21", "Style", "Dark layers", "Kazeem outdoors in a dark jacket and light trousers.", true],
  ["22", "Style", "Red graphic layers", "Kazeem posing outdoors in a red graphic T-shirt and dark trousers.", false],
  ["23", "Style", "A yellow jersey", "Kazeem taking a mirror selfie in a yellow-and-black jersey.", false],
  ["24", "Style", "A graphic statement", "Kazeem standing outdoors in a red graphic T-shirt and dark trousers.", false],
  ["25", "Style", "A mirror portrait", "Kazeem taking a mirror selfie in a yellow-and-black outfit.", false],
  ["26", "Style", "Red tee, full frame", "Kazeem posing in a red graphic T-shirt and dark trousers.", false],
  ["27", "Style", "A bold color mix", "Kazeem posing in a yellow-and-black top with dark trousers.", false],
  ["28", "Style", "A seated look", "Kazeem seated in a yellow-and-black outfit, taking a mirror selfie.", false],
  ["29", "Style", "Easy confidence", "Kazeem seated in a yellow-and-black outfit.", true],
  ["30", "Portraits", "Monochrome attitude", "A black-and-white portrait of Kazeem in a graphic T-shirt.", false],
  ["31", "Style", "Orange tailoring", "Kazeem outdoors in a bright orange tailored outfit.", false],
  ["32", "Style", "A warm-toned look", "Kazeem seated in a brown outfit and cap.", false],
  ["33", "Style", "A table-side portrait", "Kazeem seated indoors in a red-and-black outfit.", false],
  ["34", "Style", "Yellow, close up", "Kazeem taking a seated mirror selfie in a yellow-and-black top.", false],
  ["35", "Style", "White shirt, mirror frame", "Kazeem taking a mirror selfie in a white shirt and dark trousers.", false],
  ["36", "Portraits", "A monochrome graphic look", "A black-and-white full-length portrait of Kazeem in a graphic T-shirt.", false],
  ["37", "Style", "Brown and black", "Kazeem seated in a brown outfit and cap.", false],
  ["38", "Style", "A relaxed evening look", "Kazeem seated indoors in a red-and-black outfit.", true],
  ["39", "Style", "Mirror-ready", "Kazeem taking a mirror selfie in a yellow-and-black jersey.", false],
  ["40", "Style", "Red graphic tee", "Kazeem posing outdoors in a red graphic T-shirt and dark trousers.", true],
  ["41", "Style", "A bold red layer", "Kazeem posing in a red-and-black outfit.", false],
  ["42", "Style", "Yellow jersey, full frame", "Kazeem taking a mirror selfie in a yellow-and-black jersey and dark trousers.", false],
  ["43", "Style", "The graphic tee", "Kazeem posing outdoors in a red graphic T-shirt and dark trousers.", false],
].map(([number, category, caption, alt, featured]) => ({
  id: `upload-${number}`,
  src: `/assets/gallery-${number}.jpeg`,
  category,
  caption,
  alt,
  kicker: category === "Portraits" ? "Portrait" : "Style",
  featured,
}));

const featuredCaptions = {
  "original-3": "REDMAN",
  "original-4": "DRILL",
  "original-7": "NBG",
  "upload-10": "THE SMILES",
  "upload-21": "GAPOSA FINE BOY",
  "upload-29": "MAN OF STEEZ",
  "upload-38": "GRADUATE",
  "upload-40": "ALHAMDULILAHI",
};

export const gallery = [...originalPhotos, ...uploadedPhotos].map((item) => ({
  ...item,
  kicker: featuredCaptions[item.id] ?? item.kicker,
}));
