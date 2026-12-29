import iconStepCameras from '../../assets/icons/icon-step-cameras.svg'
import iconStepExtra from '../../assets/icons/icon-step-extra.svg'
import iconStepPlan from '../../assets/icons/icon-step-plan.svg'
import iconStepSensors from '../../assets/icons/icon-step-sensors.svg'
import type { StepId } from '../../data/products'

export interface StepIconProps {
  step: StepId
  className?: string
}

const STEP_ICONS: Record<
  StepId,
  { src: string; width: number; height: number; wrapClass: string; imgClass: string }
> = {
  cameras: {
    src: iconStepCameras,
    width: 26,
    height: 26,
    wrapClass: 'h-[20px] w-[20px] md:h-[26px] md:w-[26px] 2xl:h-[30px] 2xl:w-[30px]',
    imgClass: 'h-[20px] w-[20px] md:h-[26px] md:w-[26px] 2xl:h-[30px] 2xl:w-[30px]',
  },
  plan: {
    src: iconStepPlan,
    width: 26,
    height: 27,
    wrapClass: 'h-[25px] w-[24px] md:h-[27px] md:w-[26px] 2xl:h-[31px] 2xl:w-[30px]',
    imgClass: 'h-[25px] w-[24px] md:h-[27px] md:w-[26px] 2xl:h-[31px] 2xl:w-[30px]',
  },
  sensors: {
    src: iconStepSensors,
    width: 26,
    height: 26,
    wrapClass: 'h-[20px] w-[20px] md:h-[26px] md:w-[26px] 2xl:h-[30px] 2xl:w-[30px]',
    imgClass: 'h-[20px] w-[20px] md:h-[26px] md:w-[26px] 2xl:h-[30px] 2xl:w-[30px]',
  },
  extra: {
    src: iconStepExtra,
    width: 18,
    height: 20,
    wrapClass: 'h-[20px] w-[20px] md:h-[26px] md:w-[26px] 2xl:h-[30px] 2xl:w-[30px]',
    imgClass: 'h-[20px] w-[18px]',
  },
}

export default function StepIcon({ step, className = '' }: StepIconProps) {
  const icon = STEP_ICONS[step]
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center dark:brightness-125 ${icon.wrapClass} ${className}`.trim()}
    >
      <img
        src={icon.src}
        alt=""
        width={icon.width}
        height={icon.height}
        className={`block max-w-none shrink-0 ${icon.imgClass}`.trim()}
      />
    </span>
  )
}
