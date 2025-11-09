import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImageGallery = ({ images = [] }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    if (!images || images?.length === 0) {
        return (
            <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                    <Icon name="ImageOff" size={48} className="text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground font-caption">Aucune image disponible</p>
                </div>
            </div>
        );
    }

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images?.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images?.length) % images?.length);
    };

    const goToImage = (index) => {
        setCurrentImageIndex(index);
    };

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative w-full h-96 md:h-[500px] bg-muted rounded-lg overflow-hidden">
                <Image
                    src={images?.[currentImageIndex]?.url}
                    alt={images?.[currentImageIndex]?.alt}
                    className="w-full h-full object-cover"
                />

                {/* Navigation Arrows */}
                {images?.length > 1 && (
                    <>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 backdrop-blur-sm"
                            iconName="ChevronLeft"
                            iconSize={20}
                        />
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background/90 backdrop-blur-sm"
                            iconName="ChevronRight"
                            iconSize={20}
                        />
                    </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-caption text-foreground">
            {currentImageIndex + 1} / {images?.length}
          </span>
                </div>
            </div>
            {/* Thumbnail Navigation */}
            {images?.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {images?.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => goToImage(index)}
                            className={`flex-shrink-0 w-20 h-16 rounded-md overflow-hidden border-2 animate-smooth ${
                                index === currentImageIndex
                                    ? 'border-primary' :'border-transparent hover:border-muted-foreground'
                            }`}
                        >
                            <Image
                                src={image?.url}
                                alt={image?.alt}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageGallery;
