// Gathers every procedure JSON file into one list forthe screen to use.
import { Procedure } from '@/types/procedure';

import mobilePhone from './mobile-phone.json';
import usbStick from './usb-stick.json';
import laptop from './laptop.json';

// The ": Procedure[]" makes TypeScript check every file matches the Procedure type.
export const procedures: Procedure[] = [mobilePhone, usbStick, laptop];

