import TypographyComponent from "@/components/common/TypographyComponent"
import FadeIntoView from "@/components/common/animations/FadeIntoView"
import PartnerLogoAnimation from "./PartnerLogoAnimation"


const Partners = () => {
    return (
        <FadeIntoView>
            <section className="rounded-2xl  py-10 text-center">
                <div className="flex flex-col items-center gap-4">
                    <h2 className="text-lg font-bold leading-7 tracking-normal">Our Partners</h2>
                    <TypographyComponent variant="h1" className="leading-12">
                        Powered by the Leading Infrastructure
                    </TypographyComponent>
                    <TypographyComponent variant="body-large" className="max-w-180 text-center">
                        We partner with industry giants and government entities to ensure every pallet you store is
                        backed by world-class standards and local compliance.
                    </TypographyComponent>
                </div>

                <PartnerLogoAnimation />
            </section>
        </FadeIntoView>
    )
}

export default Partners
