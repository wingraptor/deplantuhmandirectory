import business from "../assets/card-images/business.jpg";
import farmer from "../assets/card-images/farmer.jpg";
import freighting from "../assets/card-images/freighting.jpg";
import kale from "../assets/card-images/kale.jpg";
import organisation from "../assets/card-images/organisation.jpg";
import produce from "../assets/card-images/produce.jpg";
import soil from "../assets/card-images/soil-mulch.jpg";

const byCategory = {
  agriculturalsupplies: soil,
  business,
  consultancy: organisation,
  cooperative: organisation,
  farmshop: produce,
  "farmer'smarket": produce,
  food: produce,
  gardensupplies: soil,
  landscaping: soil,
  nursery: farmer,
  treeremoval: soil,
  expertise: organisation,
  farm: farmer,
  farmer,
  freighting,
  organisation,
  restaurant: produce,
  soilmixesandamendments: soil,
  soilandammendments: soil,
  soilandamendments: soil,
};

export const categoryImage = (category) =>
  byCategory[category.toLowerCase().replace(/[ .]/g, "")] ?? kale;
