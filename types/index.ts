// This interface defines the shape of the data
// we'll get from the CMS.
export interface EstateImage {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  cloudinaryId: string;
  createdAt: string;
  updatedAt: string;
}