import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";

export function SeedButton() {
  const seedData = useMutation(api.seed.seedData);
  const [isSeeding, setIsSeeding] = useState(false);

  const handleSeed = async () => {
    setIsSeeding(true);
    try {
      await seedData();
      toast.success("Sample data loaded successfully!");
    } catch (error) {
      toast.error("Failed to load sample data");
      console.error(error);
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <button
      onClick={handleSeed}
      disabled={isSeeding}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {isSeeding ? "Loading..." : "Load Sample Data"}
    </button>
  );
}
