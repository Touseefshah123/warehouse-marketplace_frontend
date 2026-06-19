import Image from 'next/image'
import { LoginHeroImage, LoginForm } from "@/lib/imports/assets"

const LoginView = () => {
    return (
        <div className='grow grid lg:grid-cols-2'>
            <div className='relative hidden lg:block'>
                <Image src={LoginHeroImage.src} alt="Login" fill className='object-cover' />
            </div>
            <div className='flex justify-center items-center p-4 md:p-6'>
                <LoginForm />
            </div>
        </div>
    )
}

export default LoginView
