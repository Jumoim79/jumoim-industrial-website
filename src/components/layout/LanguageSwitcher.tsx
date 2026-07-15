"use client";


import {useLocale} from "next-intl";
import {usePathname,useRouter} from "next/navigation";


const languages=[

{
code:"en",
name:"English"
},

{
code:"zh",
name:"中文"
}

];


export default function LanguageSwitcher(){


const locale=useLocale();

const router=useRouter();

const pathname=usePathname();



function changeLanguage(
newLocale:string
){

const newPath =
pathname.replace(
`/${locale}`,
`/${newLocale}`
);


router.push(newPath);


}



return (

<select

className="language-select"

value={locale}

onChange={(e)=>
changeLanguage(e.target.value)
}

>


{
languages.map(lang=>(

<option

key={lang.code}

value={lang.code}

>

{lang.name}

</option>

))

}


</select>

);


}