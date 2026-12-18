import FamiliesGallery from "../../components/FamiliesGallery";

export const metadata = {
  title: "Kappa Theta Pi UTD - Families",
  description:
    "Meet the families of Kappa Theta Pi Mu Chapter at UT Dallas.",
};

const families = [
  {
    name: "Aman's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538417/Brother%20Page/Families/Aman%27s_Family.jpg",
    head: "Aman",
    members: [
      "Shreyas",
      "Yesh",
      "Ethan",
      "Om",
      "Pranay",
      "Anya",
      "Aarav",
      "Sreehitha",
      "Vedanth",
      "Rishith",
    ],
  },
  {
    name: "Ashrita's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538418/Brother%20Page/Families/Ashrita%27s_Family.jpg",
    head: "Ashrita",
    members: ["Madhav", "Aashini", "Mithilesh"],
  },
  {
    name: "Kavin's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538418/Brother%20Page/Families/Kavin%27s_Family.jpg",
    head: "Kavin",
    members: [
      "Simon",
      "Afeef",
      "Ayush",
      "Nirmal",
      "Jiya",
      "Sam",
      "Pranav K",
      "Dheeran",
      "Punit",
    ],
  },
  {
    name: "Lalith's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538419/Brother%20Page/Families/Lalith%27s_Family.jpg",
    head: "Lalith",
    members: ["Hemant", "Ritwik"],
  },
  {
    name: "Mekha's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538419/Brother%20Page/Families/Mekha%27s_Family.jpg",
    head: "Mekha",
    members: [
      "Abhi A",
      "Joel",
      "Krish P",
      "Navmi",
      "Siri",
      "Bhavaneeth",
      "Kida",
      "Satwika",
      "Audrina",
      "Anagha",
      "Andrew",
      "Sahar",
      "Amulya",
    ],
  },
  {
    name: "Praneel's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538420/Brother%20Page/Families/Praneel%27s_Family.jpg",
    head: "Praneel",
    members: ["Tanna", "Kush", "Varish", "Tharoon"],
  },
  {
    name: "Prateek and Viraaj's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538421/Brother%20Page/Families/Prateek_and_Viraaj%27s_Family.jpg",
    head: "Prateek and Viraaj",
    members: ["Pranav C", "Sreyas", "Krish K", "Harshith", "Avinash", "Abhinav B"],
  },
  {
    name: "Vignesh's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538421/Brother%20Page/Families/Vignesh%27s_Family.jpg",
    head: "Vignesh",
    members: ["Jonathan", "Bhargav"],
  },
];

const Families = () => {
  return (
    <div className="w-full min-h-screen bg-white pt-24 text-black">
      <div className="text-primary text-header1 font-bold font-poppins flex text-center justify-center items-center">
        Families
      </div>
      <p className="mt-4 mb-10 text-center text-gray-600 max-w-2xl mx-auto px-4">
        The families that make our chapter feel like home.
      </p>
      <FamiliesGallery families={families} />
    </div>
  );
};

export default Families;
