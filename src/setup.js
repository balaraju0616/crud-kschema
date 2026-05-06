import{kschema}from"@keshavsoft/kschema";
import path from"path";
import{fileURLToPath}from"url";

const __dirname=path.dirname(fileURLToPath(import.meta.url));
const root=path.join(__dirname,"..");

kschema.loadConfig({
  DataPath:path.join(root,"data"),
  SchemaPath:path.join(root,"schemas")
});

export{kschema};