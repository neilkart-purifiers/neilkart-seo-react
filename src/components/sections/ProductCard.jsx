import Card from '../ui/Card';
import Tags from '../ui/Tags';

/** Standard unit card. `illustration` is any node (e.g. <DomesticUnit />). */
export default function ProductCard({ index, name, text, tags, illustration }) {
  return (
    <Card index={index}>
      {illustration}
      <h3>{name}</h3><p>{text}</p>
      <Tags items={tags} />
    </Card>
  );
}
