interface FeatureCardProps {
  title: string;
  description: string;
}

export default function FeatureCard({
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="p-6 border rounded-xl shadow-sm hover:shadow-md transition text-black bg-white">
      <h4 className="text-xl font-semibold mb-3 text-black">{title}</h4>
      <p className="text-black">{description}</p>
    </div>
  );
}
