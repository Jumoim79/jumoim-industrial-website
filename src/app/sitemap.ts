import {MetadataRoute} from "next";


export default function sitemap(): MetadataRoute.Sitemap {


const baseUrl =
"https://www.jumoim.com";



const locales = [
"en",
"zh"
];



const pages = [
"",
"/about",
"/capabilities",
"/case-studies",
"/quality-control",
"/cnc",
"/mold",
"/rfq",
"/blog"
];



return locales.flatMap((locale)=>


pages.map((page)=>({


url:
`${baseUrl}/${locale}${page}`,


lastModified:
new Date(),


changeFrequency:
"monthly",


priority:
page===""
?
1
:
0.7



}))


);


}