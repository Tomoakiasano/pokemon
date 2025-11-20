import Image from 'next/image';

type Props = {
  name: string;
  imageUrl: string;
};

export default function PokemonCard({ name, imageUrl }: Props) {
  return (
    <div className='flex justify-center items-center flex-col'>
      <Image src={imageUrl} alt={name} width={100} height={100} />
      <h2 className='mt-2 capitalize'>{name}</h2>
    </div>
  )
}