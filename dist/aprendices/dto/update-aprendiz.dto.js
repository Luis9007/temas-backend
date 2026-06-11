"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAprendizDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_aprendiz_dto_1 = require("./create-aprendiz.dto");
class UpdateAprendizDto extends (0, mapped_types_1.PartialType)(create_aprendiz_dto_1.CreateAprendizDto) {
}
exports.UpdateAprendizDto = UpdateAprendizDto;
//# sourceMappingURL=update-aprendiz.dto.js.map