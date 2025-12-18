// ============================================
// TESTES: GERADOR DE LOGS DO MIRO
// ============================================

const MiroLogGenerator = require("../../../../../src/miro-log-simulator/backend/src/generators/MiroLogGenerator");

describe("MiroLogGenerator", () => {
  describe("generateId()", () => {
    test("deve gerar um ID válido no formato correto", () => {
      const id = MiroLogGenerator.generateId();
      expect(id).toMatch(/^3458764\d{9}$/);
      expect(id.length).toBe(16);
    });

    test("deve gerar IDs diferentes a cada chamada", () => {
      const id1 = MiroLogGenerator.generateId();
      const id2 = MiroLogGenerator.generateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe("generateUserId()", () => {
    test("deve gerar um User ID válido no formato correto", () => {
      const userId = MiroLogGenerator.generateUserId();
      expect(userId).toMatch(/^3074457\d{9}$/);
      expect(userId.length).toBe(16);
    });

    test("deve gerar User IDs diferentes a cada chamada", () => {
      const userId1 = MiroLogGenerator.generateUserId();
      const userId2 = MiroLogGenerator.generateUserId();
      expect(userId1).not.toBe(userId2);
    });
  });

  describe("getTimestamp()", () => {
    test("deve retornar uma string ISO válida", () => {
      const timestamp = MiroLogGenerator.getTimestamp();
      expect(timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
      expect(new Date(timestamp).toISOString()).toBe(timestamp);
    });
  });

  describe("generateCreatedLog()", () => {
    test("deve gerar um log de criação válido", () => {
      const log = MiroLogGenerator.generateCreatedLog();

      expect(log).toHaveProperty("event", "item_created");
      expect(log).toHaveProperty("timestamp");
      expect(log).toHaveProperty("board_id", "3458764595883030614");
      expect(log).toHaveProperty("user_id");
      expect(log).toHaveProperty("item");

      expect(log.item).toHaveProperty("id");
      expect(log.item).toHaveProperty("type", "card");
      expect(log.item).toHaveProperty("data");
      expect(log.item).toHaveProperty("position");
      expect(log.item).toHaveProperty("geometry");
      expect(log.item).toHaveProperty("created_at");
      expect(log.item).toHaveProperty("created_by");

      expect(log.item.data).toHaveProperty("title");
      expect(log.item.data).toHaveProperty("description");
      expect(log.item.data).toHaveProperty("status", "open");
      expect(log.item.data).toHaveProperty("tags");

      expect(log.item.position).toHaveProperty("x");
      expect(log.item.position).toHaveProperty("y");
      expect(typeof log.item.position.x).toBe("number");
      expect(typeof log.item.position.y).toBe("number");

      expect(log.item.geometry).toHaveProperty("width", 200);
      expect(log.item.geometry).toHaveProperty("height", 150);
    });

    test("deve gerar logs diferentes a cada chamada", () => {
      const log1 = MiroLogGenerator.generateCreatedLog();
      const log2 = MiroLogGenerator.generateCreatedLog();
      expect(log1.item.id).not.toBe(log2.item.id);
      expect(log1.timestamp).not.toBe(log2.timestamp);
    });
  });

  describe("generateUpdatedLog()", () => {
    test("deve gerar um log de atualização válido", () => {
      const log = MiroLogGenerator.generateUpdatedLog();

      expect(log).toHaveProperty("event", "item_updated");
      expect(log).toHaveProperty("timestamp");
      expect(log).toHaveProperty("board_id", "3458764595883030614");
      expect(log).toHaveProperty("user_id");
      expect(log).toHaveProperty("item");

      expect(log.item).toHaveProperty("id");
      expect(log.item).toHaveProperty("type", "card");
      expect(log.item).toHaveProperty("changes");
      expect(log.item).toHaveProperty("updated_at");
      expect(log.item).toHaveProperty("updated_by");

      expect(log.item.changes).toHaveProperty("title");
      expect(log.item.changes).toHaveProperty("status");
      expect(log.item.changes).toHaveProperty("description");

      expect(log.item.changes.title).toHaveProperty("old");
      expect(log.item.changes.title).toHaveProperty("new");
      expect(log.item.changes.status).toHaveProperty("old", "open");
      expect(log.item.changes.status).toHaveProperty("new", "in_progress");
    });
  });

  describe("generateMovedLog()", () => {
    test("deve gerar um log de movimento válido", () => {
      const log = MiroLogGenerator.generateMovedLog();

      expect(log).toHaveProperty("event", "item_moved");
      expect(log).toHaveProperty("timestamp");
      expect(log).toHaveProperty("board_id", "3458764595883030614");
      expect(log).toHaveProperty("user_id");
      expect(log).toHaveProperty("item");

      expect(log.item).toHaveProperty("id");
      expect(log.item).toHaveProperty("type", "card");
      expect(log.item).toHaveProperty("position");
      expect(log.item).toHaveProperty("moved_at");
      expect(log.item).toHaveProperty("moved_by");

      expect(log.item.position).toHaveProperty("old");
      expect(log.item.position).toHaveProperty("new");
      expect(log.item.position.old).toHaveProperty("x");
      expect(log.item.position.old).toHaveProperty("y");
      expect(log.item.position.new).toHaveProperty("x");
      expect(log.item.position.new).toHaveProperty("y");

      expect(typeof log.item.position.old.x).toBe("number");
      expect(typeof log.item.position.old.y).toBe("number");
      expect(typeof log.item.position.new.x).toBe("number");
      expect(typeof log.item.position.new.y).toBe("number");
    });
  });

  describe("generateDeletedLog()", () => {
    test("deve gerar um log de deleção válido", () => {
      const log = MiroLogGenerator.generateDeletedLog();

      expect(log).toHaveProperty("event", "item_deleted");
      expect(log).toHaveProperty("timestamp");
      expect(log).toHaveProperty("board_id", "3458764595883030614");
      expect(log).toHaveProperty("user_id");
      expect(log).toHaveProperty("item");

      expect(log.item).toHaveProperty("id");
      expect(log.item).toHaveProperty("type", "card");
      expect(log.item).toHaveProperty("deleted_at");
      expect(log.item).toHaveProperty("deleted_by");
    });
  });

  describe("Estrutura de dados consistente", () => {
    test("todos os logs devem ter board_id fixo", () => {
      const created = MiroLogGenerator.generateCreatedLog();
      const updated = MiroLogGenerator.generateUpdatedLog();
      const moved = MiroLogGenerator.generateMovedLog();
      const deleted = MiroLogGenerator.generateDeletedLog();

      expect(created.board_id).toBe("3458764595883030614");
      expect(updated.board_id).toBe("3458764595883030614");
      expect(moved.board_id).toBe("3458764595883030614");
      expect(deleted.board_id).toBe("3458764595883030614");
    });

    test("todos os logs devem ter timestamps válidos", () => {
      const logs = [
        MiroLogGenerator.generateCreatedLog(),
        MiroLogGenerator.generateUpdatedLog(),
        MiroLogGenerator.generateMovedLog(),
        MiroLogGenerator.generateDeletedLog(),
      ];

      logs.forEach((log) => {
        expect(() => new Date(log.timestamp)).not.toThrow();
        expect(new Date(log.timestamp).getTime()).toBeGreaterThan(0);
      });
    });
  });
});
