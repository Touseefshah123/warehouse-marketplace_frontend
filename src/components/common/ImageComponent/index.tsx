import { cn } from '@/lib/utils';
import Image from 'next/image';
import { FC } from 'react'

type IProps = {
    source: string;
    altText: string;
    width: number;
    height: number;
    className?: string;
    objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
    withContainer?: boolean;
    priority?: boolean;
}

const ImageComponent: FC<IProps> = ({ withContainer = true, source, altText, width, height, className, objectFit = 'none', priority = false }) => {
    if (withContainer) {
        return (
            <div className={cn('overflow-hidden', className)}>
                <Image src={source} alt={altText} width={width} height={height} className='w-full h-full' style={{ objectFit }} priority={priority} />
            </div>
        )
    }
    return <Image src={source} alt={altText} width={width} height={height} className={className} style={{ objectFit }} />
}

export default ImageComponent