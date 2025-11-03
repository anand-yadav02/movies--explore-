export default function CategoryTabs({ value, onChange }) {
  const tabs = ['popular','top_rated','upcoming']
  return (
    <div className="flex gap-2">
      {tabs.map(tab => (
        <button key={tab} onClick={() => onChange(tab)} className={`px-3 py-2 rounded ${value===tab ? 'bg-indigo-600 text-white' : 'border'}`}>
          {tab.replace('_',' ').toUpperCase()}
        </button>
      ))}
    </div>
  )
}
