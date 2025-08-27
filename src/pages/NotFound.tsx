import { ArrowLeft, Home, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion, easeOut } from "framer-motion";

export default function NotFound() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
      <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="min-h-screen bg-gradient-to-br from-background to-muted dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors duration-300"
      >
        <motion.div className="text-center max-w-lg mx-auto" variants={containerVariants}>
          {/* 404 Visual */}
          <motion.div
              className="mb-8"
              variants={itemVariants}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <div className="text-8xl font-extrabold text-primary drop-shadow-lg mb-4">404</div>
            <motion.div
                className="w-24 h-1 bg-primary mx-auto rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "6rem" }}
                transition={{ duration: 0.6, delay: 0.2 }}
            />
          </motion.div>

          {/* Content */}
          <motion.div className="space-y-3 mb-8" variants={itemVariants}>
            <h1 className="text-3xl font-bold text-foreground">Page Not Found</h1>
            <p className="text-muted-foreground leading-relaxed">
              Sorry, we couldn’t find the page you were looking for. It might have been moved, deleted, or the URL was typed incorrectly.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-3 justify-center" variants={itemVariants}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={() => navigate(-1)} variant="outline" className="gap-2 transition-transform">
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={() => navigate("/")} className="gap-2 transition-transform">
                <Home className="w-4 h-4" />
                Dashboard
              </Button>
            </motion.div>
          </motion.div>

          {/* Additional Help */}
          <motion.div className="mt-10 p-5 bg-card rounded-lg border border-border shadow-sm" variants={itemVariants}>
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Need Help?</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              If you believe this page should exist, please contact our administrator.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" className="gap-2">
                Contact Support
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
  );
}
