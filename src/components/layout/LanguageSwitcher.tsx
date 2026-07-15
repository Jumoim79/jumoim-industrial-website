import Link from "next/link";


export default function LanguageSwitcher({
locale
}:{
locale:string
}){


return(

<div className="language">


<Link href="/en">
EN
</Link>


<span>
|
</span>


<Link href="/zh">
中文
</Link>


</div>

)

}