import React from 'react';
import { useExtendClass } from '../../../../components/hooks';


export default function ProgressBar(props) {
    const { value, minValue, maxValue } = props;
    const className = useExtendClass("progress md-nw-appt-pgbar", props.className);

    var widthRatio = 0;
    if (value && maxValue) {
        widthRatio = (value / maxValue) * 100;
    }

    return (
        <div className={className}>
            <div className="progress-bar" role="progressbar" style={{width: `${widthRatio}%`}}
                aria-valuenow={Number(value)} aria-valuemin={Number(minValue)} aria-valuemax={Number(maxValue)}>
            </div>
        </div>
    );
}