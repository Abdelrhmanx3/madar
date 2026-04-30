import { createClient } from '@supabase/supabase-js'
const bucket = 'main-bucket'

export const supabase = createClient(
  process.env.SUPABASE_URL as string,
  process.env.SUPABASE_KEY as string,
)

export const uploadImage = async (image: File) => {
  const timestamp = Date.now()
  const newName = `${timestamp}-${image.name.replace(/[^a-zA-Z0-9.]/g, '-')}`
  const { data } = await supabase.storage.from(bucket).upload(newName, image, { cacheControl: "3600" })
  if (!data) throw new Error('image upload failed')
  return supabase.storage.from(bucket).getPublicUrl(newName).data.publicUrl
}
export const deleteImage = async (url: string) => {
  const urlName = url.split('/').pop()
  if (!urlName) throw new Error('invalid Url')
  return supabase.storage.from(bucket).remove([urlName])
} 