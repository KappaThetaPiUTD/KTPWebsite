import MemberCard from "../../components/MemberCard";
import React from "react";
import { executiveBoardMembers, directorBoardMembers } from "../../lib/roster";

export const metadata = {
  title: "Kappa Theta Pi UTD - Brothers",
  description:
    "Meet the brothers of Kappa Theta Pi Mu Chapter at UT Dallas: our executive board, director board, and active members.",
};



const activeMembers = [
  {
    name: "Mekha Mathew",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783395863/Brother%20Page/Spring%202026/Mekha_Mathew.jpg",
    linkedin: "https://www.linkedin.com/in/mekha-mathew-7402b4275/",
  },
  {
    name: "Ruthvik Penmatsa",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190823/Brother%20Page/Actives/IMG_5706_pehj8h.jpg",
    linkedin: "https://www.linkedin.com/in/ruthvikpenmatsa/",
  },
  {
    name: "Praneel Sreepada",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771277580/Brother%20Page/Actives/IMG_5702_xqkzil.jpg",
    linkedin: "https://www.linkedin.com/in/praneelsreepada/",
  },
  {
    name: "Itbaan Alam",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1740683119/image_11_uatklb.png",
    linkedin: "http://linkedin.com/in/itbaanalam",
  },
  {
    name: "Aadhav Manimurugan",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1740683127/image_9_cmr6km.png",
    linkedin: "http://linkedin.com/in/aadhav-",
  },
  {
    name: "Mohammed Faadil Khan",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190962/Brother%20Page/Actives/IMG_5452_issyik.jpg",
    linkedin: "https://www.linkedin.com/in/mohammed-faadil-khan-6a196b287/",
  },
  {
    name: "Ayush Velhal",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190875/Brother%20Page/Actives/IMG_5569_ceoasl.jpg", // Add Ayush's image URL
    linkedin: "https://www.linkedin.com/in/ayush-velhal/",
  },

  {
    name: "Aaron Gheevarghese",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771193596/Brother%20Page/Actives/IMG_5572_v5jgz8.jpg", // Add Aaron's image URL
    linkedin: "https://www.linkedin.com/in/aarongheevarghese/",
  },

  {
    name: "Krish Patel",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190927/Brother%20Page/Actives/IMG_5530_gwhixw.jpg", // Add Aaron's image URL
    linkedin: "https://www.linkedin.com/in/krish-patel10/",
  },
  {
    name: "Aarav Ashok",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783463311/Brother%20Page/Spring%202026/Aarav_Ashok.png",
    linkedin: "https://www.linkedin.com/in/aaravashok",
  },
  {
    name: "Aashini Chalasani",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783657281/Brother%20Page/Spring%202026/Aashini_Chalasani.png",
    linkedin: "https://www.linkedin.com/in/aashinichalasani/",
  },
  {
    name: "Afeef Zarraf",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783207294/Brother%20Page/Actives/afeef_zarraf.jpg",
    linkedin: "https://www.linkedin.com/in/afeef-zarraf",
  },
  {
    name: "Anya Konda",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783207410/Brother%20Page/Actives/anya_konda.jpg",
    linkedin: "",
  },
  {
    name: "Jonathan Ebenezer",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534048/Brother%20Page/Fall%202026/Jonathan_Ebenezer.jpg",
    linkedin: "",
  },
  {
    name: "Kida Khanooni",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783207646/Brother%20Page/Actives/kida_khanooni.jpg",
    linkedin: "https://www.linkedin.com/in/kida-khanooni-b89076288",
  },
  {
    name: "Kushagra Mathur",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783207409/Brother%20Page/Actives/kushagra_mathur.jpg",
    linkedin: "https://www.linkedin.com/in/kushagra-mathur-88a31a28a/",
  },
  {
    name: "Lalith Keertipati",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534050/Brother%20Page/Fall%202026/Lalith_Keertipati.jpg",
    linkedin: "https://www.linkedin.com/in/lalith-raju-keertipati/",
  },
  {
    name: "Navmi Srithaj",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190844/Brother%20Page/Actives/IMG_5599_dcvebb.jpg",
    linkedin: "",
  },
  {
    name: "Nirmal Shah",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783207295/Brother%20Page/Actives/nirmal_shah.jpg",
    linkedin: "https://linkedin.com/in/nirmal-shah1",
  },
  {
    name: "Prateek Banda",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783207292/Brother%20Page/Actives/prateek_banda.jpg",
    linkedin: "",
  },
  {
    name: "Sam Paudel",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1783463312/Brother%20Page/Spring%202026/Sam_Paudel.png",
    linkedin: "https://www.linkedin.com/in/samyam-paudel-785302353/",
  },
  {
    name: "Siri Kishore Dola",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190835/Brother%20Page/Actives/IMG_5646_hiubqi.jpg",
    linkedin: "https://www.linkedin.com/in/siri-kishore-dola/",
  },
  {
    name: "Tanmayi Addanki",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1771190850/Brother%20Page/Actives/IMG_5607_fpscrf.jpg",
    linkedin: "",
  },
  {
    name: "Viraaj Singh",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534054/Brother%20Page/Fall%202026/Viraaj_Singh.jpg",
    linkedin: "https://www.linkedin.com/in/viraaj-singh-business/",
  },
  {
    name: "Abhinav Binu",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797533562/Brother%20Page/Fall%202026/Abhinav_Binu.jpg",
    linkedin: "",
  },
  {
    name: "Amulya Penki",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534043/Brother%20Page/Fall%202026/Amulya_Penki.jpg",
    linkedin: "",
  },
  {
    name: "Anagha Thota",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534044/Brother%20Page/Fall%202026/Anagha_Thota.jpg",
    linkedin: "",
  },
  {
    name: "Andrew John",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534044/Brother%20Page/Fall%202026/Andrew_John.jpg",
    linkedin: "",
  },
  {
    name: "Audrina Nesian",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534045/Brother%20Page/Fall%202026/Audrina_Nesian.jpg",
    linkedin: "",
  },
  {
    name: "Avinash Rao",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534045/Brother%20Page/Fall%202026/Avinash_Rao.jpg",
    linkedin: "",
  },
  {
    name: "Bhargav Harihar",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534046/Brother%20Page/Fall%202026/Bhargav_Harihar.jpg",
    linkedin: "",
  },
  {
    name: "Dheeran Suresh",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534047/Brother%20Page/Fall%202026/Dheeran_Suresh.jpg",
    linkedin: "",
  },
  {
    name: "Harshith Babu Vinod Babu",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534047/Brother%20Page/Fall%202026/Harshith_Babu_Vinod_Babu.jpg",
    linkedin: "",
  },
  {
    name: "J. Vedanth Ramakrishnan",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534048/Brother%20Page/Fall%202026/J._Vedanth_Ramakrishnan.jpg",
    linkedin: "",
  },
  {
    name: "Krish Kamal",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534049/Brother%20Page/Fall%202026/Krish_Kamal.jpg",
    linkedin: "",
  },
  {
    name: "Mithilesh Choppari",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534050/Brother%20Page/Fall%202026/Mithilesh_Choppari.jpg",
    linkedin: "",
  },
  {
    name: "Pranav Krothapalli",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534050/Brother%20Page/Fall%202026/Pranav_Krothapalli.jpg",
    linkedin: "",
  },
  {
    name: "Punit Lakhotiya",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534051/Brother%20Page/Fall%202026/Punit_Lakhotiya.jpg",
    linkedin: "",
  },
  {
    name: "Rishith Bobburu",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1715885018/Brother%20Page/Actives/KTP_LOGO_aj24pt.png",
    linkedin: "",
  },
  {
    name: "Ritwik Mukkamala",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797533562/Brother%20Page/Fall%202026/Ritwik_Mukkamala.jpg",
    linkedin: "",
  },
  {
    name: "Sahar Naematullah",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534051/Brother%20Page/Fall%202026/Sahar_Naematullah.jpg",
    linkedin: "",
  },
  {
    name: "Satwika Vasepalli",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534052/Brother%20Page/Fall%202026/Satwika_Vasepalli.jpg",
    linkedin: "",
  },
  {
    name: "Sreehitha Ponnapati",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534052/Brother%20Page/Fall%202026/Sreehitha_Ponnapati.jpg",
    linkedin: "",
  },
  {
    name: "Tharoon Eswar",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534053/Brother%20Page/Fall%202026/Tharoon_Eswar.jpg",
    linkedin: "",
  },
  {
    name: "Varish Nuthi",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534053/Brother%20Page/Fall%202026/Varish_Nuthi.jpg",
    linkedin: "",
  },
  {
    name: "Yuga Madalagi",
    src: "https://res.cloudinary.com/dha44tosd/image/upload/v1797534054/Brother%20Page/Fall%202026/Yuga_Madalagi.jpg",
    linkedin: "",
  },
].sort((a, b) => a.name.localeCompare(b.name));

const alphaClassMembers = [
  "Aashna Pathi",
  "Kairavi Pandya",
  "Kanishk Garg",
  "Manasa Paruchuri",
  "Raghav Pillai",
  "Sanjana Shangle",
  "Yeshas Nath",
].sort((a, b) => a.localeCompare(b));

const betaClassMembers = [
  "Arya Thombare",
  "Avani Mehrotra",
  "Ethan Varghese",
  "Hima Nagi Reddy",
  "Krisha Amaravathi",
  "Laiba Piracha",
  "Mansi Cherukupally",
  "Mohamed Afsar Harsath Arif",
  "Monish Ravishankar",
  "Nivedh Koya",
  "Rushil Patel",
  "Sumi Suseendrababu",
  "Tariq Mahamid",
  "Wildan Susanto",
].sort((a, b) => a.localeCompare(b));

const gammaClassMembers = [
  "Aadhav Manimurugan",
  "Aamir Mohammed",
  "Aashay Vishwakarma",
  "Ajay Kumaran",
  "Aman Balam",
  "Ayushi Deshmukh",
  "Ishaan Dhandapani",
  "Itbaan Alam",
  "Kavinram Senthil",
  "Meghana Pula",
  "Mekha Mathew",
  "Mohammed Faadil Khan",
  "Venkat Sagi",
  "Vignesh Selvam",
].sort((a, b) => a.localeCompare(b));

const deltaClassMembers = [
  "Aaron Gheevarghese",
  "Abhinav Atluri",
  "Anvi Siddabhattuni",
  "Ariha Kothari",
  "Ayaan Khan",
  "Ayush Velhal",
  "Krish Patel",
  "Praneel Sreepada",
  "Rahil Islam",
  "Rishi Ramesh",
  "Ruthvik Penmatsa",
  "Sachin Selvakumar",
  "Sahaj Dahal",
  "Simon Beyene",
].sort((a, b) => a.localeCompare(b));

const epsilonClassMembers = [
  "Ashrita Dara",
  "Bhavaneeth Parnapalli",
  "Ethan Philipose",
  "Jashanpreet Singh",
  "Jiya Khurana",
  "Lalith Keertipati",
  "Navmi Srithaj",
  "Om Pansuriya",
  "Pranay Chintakunta",
  "Prateek Banda",
  "Shraddha Gangaram",
  "Siri Kishore Dola",
  "Tanmayi Addanki",
  "Viraaj Singh",
  "Yeshwanth Vajinapalli",
].sort((a, b) => a.localeCompare(b));

const zetaClassMembers = [
  "Aarav Ashok",
  "Aashini Chalasani",
  "Afeef Zarraf",
  "Anya Konda",
  "Hemant Pacha",
  "Jonathan Ebenezer",
  "Kida Khanooni",
  "Kushagra Mathur",
  "Madhav Suri",
  "Nirmal Shah",
  "Pranav Cheedalla",
  "Sam Paudel",
  "Sanika Tripathi",
  "Sreyas Chakka",
].sort((a, b) => a.localeCompare(b));

const etaClassMembers = [
  "Abhinav Binu",
  "Amulya Penki",
  "Anagha Thota",
  "Andrew John",
  "Audrina Nesian",
  "Avinash Rao",
  "Bhargav Harihar",
  "Dheeran Suresh",
  "Harshith Babu Vinod Babu",
  "J. Vedanth Ramakrishnan",
  "Krish Kamal",
  "Mithilesh Choppari",
  "Pranav Krothapalli",
  "Punit Lakhotiya",
  "Rishith Bobburu",
  "Ritwik Mukkamala",
  "Sahar Naematullah",
  "Satwika Vasepalli",
  "Sreehitha Ponnapati",
  "Tharoon Eswar",
  "Varish Nuthi",
  "Yuga Madalagi",
].sort((a, b) => a.localeCompare(b));

const Brother = () => {
  return (
    <div className="w-full h-full bg-white pt-24 text-black">
      <div className="text-primary text-header1 font-bold font-poppins flex text-center justify-center items-center">
        Executive Board
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 mt-8 max-w-5xl mx-auto px-4">
        {executiveBoardMembers.map((member, index) => (
          <MemberCard key={index} member={member} />
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex text-center justify-center items-center">
        Director Board
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 mt-8 max-w-5xl mx-auto px-4">
        {directorBoardMembers.map((member, index) => (
          <MemberCard key={index} member={member} />
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-16">
        Actives
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 mt-8 max-w-5xl mx-auto px-4">
        {activeMembers.map((member, index) => (
          <MemberCard key={index} member={member} />
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Alpha Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 px-4">
        {alphaClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Beta Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 px-4">
        {betaClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Gamma Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 px-4">
        {gammaClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Delta Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 px-4">
        {deltaClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Epsilon Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 px-4">
        {epsilonClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Zeta Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 px-4">
        {zetaClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>

      <div className="text-primary text-header1 font-bold font-poppins flex justify-center items-center mt-14">
        Eta Class
      </div>
      <div className="columns-2 sm:columns-3 gap-8 max-w-2xl mx-auto mt-4 mb-20 px-4">
        {etaClassMembers.map((member, idx) => (
          <div key={idx} className="m-2 text-center break-inside-avoid">
            {member}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brother;
