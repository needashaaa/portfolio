'use strict';

import { initTheme } from './theme.js';
import { initMenu } from './menu.js';
import { initDialog } from './request-dialog.js';
import { initForm } from './form.js';
import { initAnimations } from './animations.js';

document.documentElement.classList.add('js');
initTheme();
initMenu();
initDialog();
initForm();
initAnimations();
