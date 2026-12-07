/// <reference path="../pb_data/types.d.ts" />

// Cria o usuário de teste usado no login do app
migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");

    const record = new Record(users);
    record.set("email", "tutor@exemplo.com");
    record.set("name", "Tutor de Teste");
    record.set("verified", true);
    record.setPassword("pets1234");

    app.save(record);
  },
  (app) => {
    const record = app.findAuthRecordByEmail("users", "tutor@exemplo.com");
    app.delete(record);
  },
);
