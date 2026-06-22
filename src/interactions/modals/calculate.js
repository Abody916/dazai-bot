import * as calculateModalHandler from '../../handlers/calculateModals.js';

// نستخدم خاصية التصدير الافتراضي إذا كانت موجودة، وإلا نستخدم الدالة مباشرة
const execute = calculateModalHandler.default 
  ? calculateModalHandler.default 
  : (calculateModalHandler.execute || calculateModalHandler);

export default {
  name: 'calc_modal',
  execute: async (interaction) => {
    try {
      await execute(interaction);
    } catch (error) {
      console.error('Error in calc_modal execution:', error);
    }
  },
};
