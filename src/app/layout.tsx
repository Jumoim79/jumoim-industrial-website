import "./globals.css";


export const metadata = {
  title: "JUMOIM | Precision Mold & Advanced Manufacturing",
  description:
    "JUMOIM provides precision injection molds, metal tooling, CNC machining and advanced manufacturing solutions for global industrial customers.",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {


  return (

    <html lang="en">

      <body>

        {children}

      </body>

    </html>

  );


}