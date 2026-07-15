import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";



const locales = [
  "en",
  "zh",
  "de",
  "fr",
  "es",
  "it",
  "ja",
  "ko"
];



export const metadata: Metadata = {


  title: {

    default:
      "JUMOIM | Precision Mold & Advanced Manufacturing Solutions",

    template:
      "%s | JUMOIM"

  },


  description:
    "JUMOIM provides precision injection molds, metal stamping molds, CNC machining and metal 3D printing solutions for global industrial customers.",


  keywords:[

    "precision mold manufacturer",

    "plastic injection mold",

    "metal stamping mold",

    "CNC machining",

    "metal 3D printing",

    "conformal cooling mold",

    "precision manufacturing"

  ],



  authors:[

    {
      name:"JUMOIM Technology"
    }

  ],



  creator:
    "JUMOIM Technology",



  openGraph:{


    title:
      "JUMOIM | Precision Mold Manufacturing Partner",


    description:
      "Precision plastic molds, metal tooling, CNC machining and advanced manufacturing solutions.",


    url:
      "https://www.jumoim.com",


    siteName:
      "JUMOIM",


    locale:
      "en_US",


    type:
      "website"


  },



  robots:{


    index:true,

    follow:true


  },


};



export default function LocaleLayout({

  children,

  params,

}: {

  children: React.ReactNode;

  params:{
    locale:string;
  };

}) {



const locale = params.locale;



if(!locales.includes(locale)){

  notFound();

}



return (

<html lang={locale}>


<body>


<Header locale={locale}/>



<main>

{children}

</main>



<Footer locale={locale}/>



</body>


</html>

);


}