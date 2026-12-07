import './Badge.css';

type IBadgeSizes = 'small' | 'medium' | 'large'

function Badge({size = 'medium', outputValue}: {size?: IBadgeSizes, outputValue: string}) {
	return (
		<p className={`badge badge-${size}`}>{outputValue}</p>
	);
}

export default Badge;