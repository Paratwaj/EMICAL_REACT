import { useEffect, useRef } from 'react';

export function PieChart({ principal, interest }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const total = principal + interest;
    if (total === 0) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const principalAngle = (principal / total) * 2 * Math.PI;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + principalAngle);
    ctx.closePath();
    ctx.fillStyle = '#2563eb';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, -Math.PI / 2 + principalAngle, -Math.PI / 2 + 2 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#ea580c';
    ctx.fill();

    const innerRadius = radius * 0.6;
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(
      centerX + radius * Math.cos(-Math.PI / 2 + principalAngle),
      centerY + radius * Math.sin(-Math.PI / 2 + principalAngle)
    );
    ctx.stroke();

  }, [principal, interest]);

  const total = principal + interest;
  const principalPercentage = total > 0 ? ((principal / total) * 100).toFixed(1) : '0';
  const interestPercentage = total > 0 ? ((interest / total) * 100).toFixed(1) : '0';

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        className="mx-auto"
      />
      {total > 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-xs text-slate-500 font-medium">Total</p>
            <p className="text-lg font-bold text-slate-800">
              {new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0,
                notation: 'compact',
              }).format(total)}
            </p>
          </div>
        </div>
      )}
      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-600"></div>
            <span className="text-sm text-slate-600">Principal</span>
          </div>
          <span className="text-sm font-semibold text-slate-800">{principalPercentage}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-600"></div>
            <span className="text-sm text-slate-600">Interest</span>
          </div>
          <span className="text-sm font-semibold text-slate-800">{interestPercentage}%</span>
        </div>
      </div>
    </div>
  );
}
