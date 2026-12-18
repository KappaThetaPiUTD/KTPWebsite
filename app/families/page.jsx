import FamilyCard from "../../components/FamilyCard";

export const metadata = {
  title: "Kappa Theta Pi UTD - Families",
  description:
    "Meet the families of Kappa Theta Pi Mu Chapter at UT Dallas.",
};

const families = [
  {
    name: "Aman's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538417/Brother%20Page/Families/Aman%27s_Family.jpg",
  },
  {
    name: "Ashrita's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538418/Brother%20Page/Families/Ashrita%27s_Family.jpg",
  },
  {
    name: "Kavin's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538418/Brother%20Page/Families/Kavin%27s_Family.jpg",
  },
  {
    name: "Lalith's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538419/Brother%20Page/Families/Lalith%27s_Family.jpg",
  },
  {
    name: "Mekha's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538419/Brother%20Page/Families/Mekha%27s_Family.jpg",
  },
  {
    name: "Praneel's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538420/Brother%20Page/Families/Praneel%27s_Family.jpg",
  },
  {
    name: "Prateek and Viraaj's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538421/Brother%20Page/Families/Prateek_and_Viraaj%27s_Family.jpg",
  },
  {
    name: "Vignesh's Family",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797538421/Brother%20Page/Families/Vignesh%27s_Family.jpg",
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 mb-20 max-w-6xl mx-auto px-4">
        {families.map((family) => (
          <FamilyCard key={family.name} family={family} />
        ))}
      </div>
    </div>
  );
};

export default Families;
