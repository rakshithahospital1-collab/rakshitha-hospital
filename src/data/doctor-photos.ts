import aarvind from "@/assets/doctors/aarvind.jpg.asset.json";
import anupama from "@/assets/doctors/anupama.jpg.asset.json";
import bhagyaLaxmi from "@/assets/doctors/bhagya-laxmi.jpg.asset.json";
import gautam from "@/assets/doctors/gautam-gogityala.jpg.asset.json";
import gouriShankar from "@/assets/doctors/gouri-shankar.jpg.asset.json";
import praveenHarish from "@/assets/doctors/praveen-harish.jpg.asset.json";
import rajaSekhar from "@/assets/doctors/raja-sekhar-reddy.jpg.asset.json";
import rakeshRoshan from "@/assets/doctors/rakesh-roshan.jpg.asset.json";
import ravinderEdam from "@/assets/doctors/ravinder-edam.jpg.asset.json";
import shashiKiran from "@/assets/doctors/shashi-kiran.jpg.asset.json";
import srinivasulu from "@/assets/doctors/srinivasulu.jpg.asset.json";
import suneel from "@/assets/doctors/suneel.jpg.asset.json";
import tejaswini from "@/assets/doctors/tejaswini-v.jpg.asset.json";

/** Headshots shared by the hospital, keyed by the doctor's name in `doctors.ts`. */
export const doctorPhotos: Record<string, string> = {
  "Dr. Gautam Gorityala": gautam.url,
  "Dr. G. Aravind": aarvind.url,
  "Dr. Shashi Kiran": shashiKiran.url,
  "Dr. I. Anupama": anupama.url,
  "Dr. B. Bhagya Laxmi": bhagyaLaxmi.url,
  "Dr. Tejaswini V": tejaswini.url,
  "Dr. Rajashekar Reddy": rajaSekhar.url,
  "Dr. Sunil P": suneel.url,
  "Dr. Srinivas Bodla": srinivasulu.url,
  "Dr. S. Rakesh Roshan": rakeshRoshan.url,
  "Dr. Ravindra Edam": ravinderEdam.url,
  "Dr. Gauri Shankar J": gouriShankar.url,
  "Dr. G. Praveen Harish": praveenHarish.url,
};
