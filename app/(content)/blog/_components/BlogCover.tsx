import { BlogImage } from '@/app/(content)/blog/_components/BlogImage';

import { BLOG_IMAGE_GRADIENTS, blogImageGradientIndex } from '@/app/lib/gradients';
import { cn } from '@/app/lib/utils';

interface BlogCoverProps {
  title: string;
  image?: string;
  placeholder?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

/** A post's cover plate: its own image, or a gradient keyed to the title when it has none. */
export function BlogCover({
  title,
  image,
  placeholder,
  sizes,
  priority,
  className,
  imageClassName,
}: BlogCoverProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-lg bg-muted', className)}>
      {image ? (
        <BlogImage
          src={image}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          blurDataURL={placeholder}
          placeholder={placeholder ? 'blur' : 'empty'}
          shape="square"
          className={imageClassName}
        />
      ) : (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center',
            BLOG_IMAGE_GRADIENTS[blogImageGradientIndex(title)],
          )}
          aria-hidden
        >
          <span className="font-display select-none text-7xl text-white/80">
            {(title.trim()[0] || '?').toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}
