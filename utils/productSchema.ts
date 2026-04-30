import { z, ZodSchema } from 'zod'

export const productSchema = z.object({
  name: z.string().min(4, { message: 'name must be at least 4 characters' }).max(100, { message: 'name must be less than 100 characters' }),
  company: z.string().min(2),
  price: z.coerce.number().int().min(0, { message: 'the price must be a positive number' }),
  description: z.string().refine((descritipon) => {
    const words = descritipon.split(' ').length
    return words >= 10 && words <= 1000
  }, { message: 'description must be between 10 and 1000 words.' }),
  feature: z.coerce.boolean(),
})

export function validate<T>(schema: ZodSchema<T>, data: unknown) {
  const result = schema.safeParse(data)
  if (!result.success) {
    const errors = result.error.issues.map(issue => issue.message).join(' ,')
    throw new Error(errors)
  }
  return result.data
}


function validateImage() {
  const maxUploadSize = 1024 * 1024 * 2
  const acceptedTypeFile = ['image/']
  return z.instanceof(File).refine((file) => {
    return !file || file.size <= maxUploadSize
  }, { message: 'the image must be less than 2MB' }).refine((file) => {
    return !file || acceptedTypeFile.some((type) => file.type.startsWith(type))
  }, { message: 'File must be image' })
  }
  export const imageSchema = z.object({
    image: validateImage()
  })
export const reviewSchema = z.object({
  productId: z.string().refine((value) => value !== '', {
    message: 'Product ID cannot be empty',
  }),
  authorName: z.string().refine((value) => value !== '', {
    message: 'Author name cannot be empty',
  }),
  authorImageUrl: z.string().refine((value) => value !== '', {
    message: 'Author image URL cannot be empty',
  }),
  rating: z.coerce
    .number()
    .int()
    .min(1, { message: 'Rating must be at least 1' })
    .max(5, { message: 'Rating must be at most 5' }),
  comment: z
    .string()
    .min(10, { message: 'Comment must be at least 10 characters long' })
    .max(1000, { message: 'Comment must be at most 1000 characters long' }),
});