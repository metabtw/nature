import Image from "next/image"

const Guide = () => (
  <section className="flexCenter flex-col">
    <div className="padding-container max-container w-full pb-24">
      <Image
        src="/camp.svg"
        alt="kamp"
        width={50}
        height={50}
      />
      <p className="uppercase regular-18 -mt-1 mb-3 text-green-50">
        Senin için buradayız
      </p>
      <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
        <h2 className="bold-40 lg:bold-64 xl:max-w-[390px]">Seni Kolay Yoldan Rehberlik Ediyoruz</h2>
        <p className="regular-16 text-gray-30 xl:max-w-[520px]">
          Sadece NatureNook uygulaması ile artık kaybolmayacaksınız, çünkü internet bağlantısı olmadığında bile çevrimdışı haritaları destekliyoruz. Arkadaşlarını, akrabalarını ve sevdiklerini vahşi doğada eğlenmeye davet et, vadiden geç ve dağın zirvesine ulaş.
        </p>
      </div>
    </div>

    <div className="flexCenter max-container relative w-full">
      <Image
        src="/boat.png"
        alt="tekne"
        width={1440}
        height={580}
        className="w-full object-cover object-center 2xl:rounded-5xl"
      />

      <div className="absolute flex bg-white py-8 pl-5 pr-7 gap-3 rounded-3xl border shadow-md md:left-[5%] lg:top-20">
        <Image
          src="/meter.svg"
          alt="ölçer"
          width={16}
          height={158}
          className="h-full w-auto"
        />
        <div className="flexBetween flex-col">
          <div className="flex w-full flex-col">
            <div className="flexBetween w-full gap-2">
              <p className="regular-16 text-gray-20">Varış Noktası</p>
              <div className="flex flex-row items-center gap-1">
                <p className="bold-16 text-green-50">48 dk</p>
                <p className="w-2 h-2 bg-green-50 rounded-full animate-ping" />
              </div>
            </div>
            <p className="bold-20 mt-2">The Bonne</p>
          </div>

          <div className="flex w-full flex-col">
            <p className="regular-16 text-gray-20">Başlangıç Noktası</p>
            <h4 className="bold-20 mt-2 whitespace-nowrap">The Guisane</h4>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Guide